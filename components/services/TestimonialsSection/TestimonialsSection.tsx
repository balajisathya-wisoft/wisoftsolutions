'use client'

import { useState, useRef, useEffect } from 'react'
import { Swiper, SwiperSlide, SwiperClass } from 'swiper/react'
import { Autoplay, Navigation } from 'swiper/modules'
import 'swiper/css'
import 'swiper/css/navigation'
import gsap from "gsap";

import { TestimonialCard } from '@/components/cards/TestimonialCard/TestimonialCard'
import Image from 'next/image'
import styles from './TestimonialsSection.module.css'
import YouTubeModal from '@/components/popups/YouTubeModal/YouTubeModal'
import ArrowIcon from '@/components/ui/ArrowIcon/ArrowIcon'

export function TestimonialsSection({ data }: { data: any }) {
  const [activeIndex, setActiveIndex] = useState(0)
  const [video, setIsVideo] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const textRef = useRef<HTMLDivElement | null>(null);

  const [isBeginning, setIsBeginning] = useState(true);
  const [isEnd, setIsEnd] = useState(false);

  const swiperRef = useRef<SwiperClass | null>(null);

  useEffect(() => {
    if (textRef.current) {
      gsap.fromTo(
        textRef.current,
        { opacity: 0, y: 15 },
        { opacity: 1, y: 0, duration: 0.6, ease: "power2.out" }
      );
    }
  }, [activeIndex]);

  const handleSlideChange = (swiper: any) => {
    
  }

  const current = data?.testimonials?.data[activeIndex];

  return (
    <section className={`${styles.testimonials_wrapper} text-white py-20 px-4 md:px-8 pt-5`}>
      <div className="xl:max-w-6xl 2xl:max-w-7xl mx-auto relative px-4 ">
        <div className=" mb-10 relative">
          <h2 className="text-3xl font-semibold pr-4">{data.SectionTitle}</h2>
          <div className="absolute top-0 right-0 flex gap-0 md:gap-2 xl:gap-2 ">
            <button
              className={`${styles.p_btn} swiper-button-prev-service-custom p-2 rounded transition-opacity cursor-pointer ${isBeginning ? "opacity-30 pointer-events-none" : "opacity-100"
                }`}
            >
              <ArrowIcon
                direction="left"
                color={isBeginning ? "#cccccc" : "#111111"}
                backgroundColor="#eeeeee"
                size={30}
              />
            </button>

            <button
              className={`${styles.n_btn} swiper-button-next-service-custom p-2 rounded transition-opacity cursor-pointer ${isEnd ? "opacity-30 pointer-events-none" : "opacity-100"
                }`}
            >
              <ArrowIcon
                direction="right"
                color={isEnd ? "#cccccc" : "#ffffff"}
                backgroundColor="#008BCE"
                size={30}
              />
            </button>

          </div>
        </div>

        {/* Slider */}
        <Swiper
          onSwiper={(swiper) => {
            swiperRef.current = swiper;
            setIsBeginning(swiper.isBeginning);
            setIsEnd(swiper.isEnd);
          }}
          onSlideChange={(swiper) => {
            setActiveIndex(swiper.realIndex);
            setIsBeginning(swiper.isBeginning);
            setIsEnd(swiper.isEnd);
          }}
          modules={[Navigation]}
          navigation={{
            nextEl: '.swiper-button-next-service-custom',
            prevEl: '.swiper-button-prev-service-custom',
          }}
          // autoplay={{
          //   delay: 3000,
          //   disableOnInteraction: false,
          // }}
          slidesPerView={1.2}
          spaceBetween={16}
   
          breakpoints={{
            768: { slidesPerView: 2 },
            1024: { slidesPerView: 3 },
            1100: { slidesPerView: 4 },
          }}
          className="px-4"
        >
          {data?.testimonials?.data?.map((item: any, idx: number) => (
            <SwiperSlide key={item.id}>
              <TestimonialCard
                data={item}
                isActive={idx === activeIndex}
                onHover={() => setActiveIndex(idx)}
                openVideo={() => {
                  setIsOpen(true);
                  setIsVideo(item.attributes.YouTubeURL);
                }}
              />
            </SwiperSlide>
          ))}
        </Swiper>


        <div className="grid grid-cols-1 xl:grid-cols-[1fr_250px] gap-4 mt-6 ">
          <div
            ref={textRef}
            className={`${styles.text_card} bg-white text-black p-6 rounded-md`}
          >
            <p className="mb-3">{current?.attributes?.Testimonial}</p>
            <p className="font-semibold">{current?.attributes?.Name}</p>
            <p className="text-sm">{current?.attributes?.Designation}</p>
          </div>

          <div className={`${styles.review_wrapper}  p-6 rounded-md text-white flex flex-col justify-between`}>
            <div>
              <Image
                src="/images/services/icons/google-logo.svg"
                alt="Wisoft Logo"
                width={30}
                height={30}
              />
              <p className="text-lg font-bold">Google</p>
              <p className="text-sm">Business Review</p>
            </div>
            <div className="mt-4">
              <p className="text-xl font-semibold">{data.ExternalRating?.Rating}</p>
              <p className="text-yellow-400 text-lg">⭐⭐⭐⭐⭐</p>
            </div>
          </div>
        </div>
      </div>
      <YouTubeModal
        videoId={video}// Replace with your own video ID
        open={isOpen}
        onOpenChange={setIsOpen}
      />
    </section>
  )
}
