"use client"

import { useLayoutEffect, useRef, useState } from "react"
import gsap from "gsap"
import ScrollTrigger from "gsap/ScrollTrigger"
import CaseStudyCard from "@/components/cards/CaseStudyCard"
import style from "./caseStudySection.module.css"
import Image from "next/image"
import Link from "next/link"
import GalleryPopup from "@/components/popups/GalleryModal/GalleryModal"

gsap.registerPlugin(ScrollTrigger)

interface CaseStudy {
  id: number
  Title: string
  Excerpt: string
  ReadMoreLink?: string
  GalleryImages: any
  Slug: string
  CoverImage: {
    data: {
      attributes: {
        url: string
        name: string
        mime: string
        alternativeText: string
      }
    }
  },
  CoverVideoPosterImage: {
    data: {
      attributes: {
        url: string
        name: string
        mime: string
      }
    }
  }
}

interface CaseStudySectionProps {
  title: string
  items: CaseStudy[]
}

export default function CaseStudySection({ title, items }: CaseStudySectionProps) {
  const containerRef = useRef(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const scrollGridRef = useRef<HTMLDivElement | null>(null);

  const [modalImages, setModalImages] = useState<any | null>(null);

  const [open, setOpen] = useState(false);

  const handleReadMore = (images: string[]) => {
    setModalImages(images);
  };



  useLayoutEffect(() => {
    if (window.innerWidth < 1100) return;

    const container = containerRef.current;
    const scrollInner = scrollGridRef.current;

    if (!container || !scrollInner) return;

    const ctx = gsap.context(() => {
      // Register ScrollTriggers
      const pinTrigger = ScrollTrigger.create({
        trigger: container,
        start: "top 60px",
        end: () => "+=" + scrollInner.scrollHeight,
        pin: true,
        scrub: true,
      });

      const scrollAnim = gsap.to(scrollInner, {
        scrollTop: scrollInner.scrollHeight - scrollInner.clientHeight,
        ease: "none",
        duration: 5,
        scrollTrigger: {
          trigger: container,
          start: "top 60px",
          end: () => "+=" + scrollInner.scrollHeight,
          scrub: true,
        },
      });

    }, containerRef);

    return () => {
      ctx.revert();
    };
  }, []);



  return (
    <section
      ref={containerRef}
      className={`${style.case_study_section} text-white py-20 px-4 md:px-8 pt-5`}
    >
      <div className="xl:max-w-6xl 2xl:max-w-7xl mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-semibold mb-12 lg:mb-16">Case Studies</h2>

        <div className="relative  overflow-hidden">
          <div
            ref={scrollGridRef}
            className={` ${style.scrollbar_hide} lg:h-[70vh] overflow-y-auto `}
            style={{ WebkitOverflowScrolling: "touch" }}
          >
            <div className="grid md:grid-cols-2 gap-10 md:gap-10 lg:gap-10">
              {items.map((item, index) => {
                const img = item.CoverImage.data.attributes;

                const imageUrl = item.CoverImage?.data?.attributes?.url;
                const alt = item.CoverImage?.data?.attributes?.alternativeText || "";

                let is_video = false;
                let videoPoster = "";

                if (item.CoverImage?.data?.attributes?.mime.indexOf("video") != -1) {
                  videoPoster = item.CoverVideoPosterImage?.data?.attributes?.url || "";
                  is_video = true;
                }
                return (
                  <div
                    key={item.id}
                    ref={(el) => {
                      cardRefs.current[index] = el;
                    }}
                    className={`${index % 2 !== 0 ? "lg:mt-15" : ""} will-change-transform  `}
                  >
                    <Link
                    href={`/case-studies/${item.Slug}`} >
                    <div className={`${style.card} relative  overflow-hidden shadow-lg`}>

                      {is_video ? (<>
                        <video
                          src={`${process.env.NEXT_PUBLIC_STRAPI_API_BASE || ''}${imageUrl}`}
                          autoPlay
                          loop
                          muted
                          playsInline
                          width={621}
                          height={600}
                          poster={`${process.env.NEXT_PUBLIC_STRAPI_API_BASE || ''}${videoPoster}`}
                          className={`${style.case_study_cover}  object-cover rounded-lg`}
                        ></video>
                      </>) : (<>
                        <Image
                          src={`${process.env.NEXT_PUBLIC_STRAPI_API_BASE}${imageUrl}`}
                          alt={title}
                          width={621}
                          height={600}
                          className={`${style.case_study_cover}  object-cover rounded-lg`}
                        />
                      </>)}
                      <div className={`${style.textOverlay} absolute px-5 py-5 shadow-md flex justify-start items-center`}>
                        <div className={``}>
                          <p className="text-xs mb-2">{item.Title}</p>
                          <h3 className="text-base font-bold leading-snug mb-2">{item.Excerpt}</h3>
                          {item.ReadMoreLink && (
                            <button className={`${style.read_more} text-sm text-black-500 underline cursor-pointer`} >
                              {/* <Link
                              href={"#"}
                              className="text-sm text-blue-500 underline"
                            >
                              Read More
                            </Link> */}
                              Read More
                            </button>
                          )}
                        </div>
                      </div>
                    </div>
                    </Link>
                  </div>
                )
              })}
            </div>
          </div>
        </div>
        {modalImages && (
          <GalleryPopup open={open} setOpen={setOpen} slides={modalImages} />
        )}
      </div>
    </section>

  )
}
