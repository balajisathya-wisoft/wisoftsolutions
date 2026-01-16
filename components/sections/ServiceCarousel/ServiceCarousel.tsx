'use client';

import { Swiper, SwiperSlide, SwiperClass } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/pagination';
import { Autoplay, Navigation, Pagination } from 'swiper/modules';
import styles from "./ServiceCarousel.module.css"
import { useState, useRef } from "react";


import Image from 'next/image';
import React from 'react';
import ArrowIcon from '@/components/ui/ArrowIcon/ArrowIcon';

// Define the type for individual service items
interface ServiceItem {
    id: number;
    Title: string;
    Description: string;
    ButtonText: string;
    ButtonLink: string;
    FeaturedImage: {
        url: string;
    };
}

// Define props type
interface ServiceCarouselProps {
    services: ServiceItem[];
}

const ServiceCarousel: React.FC<ServiceCarouselProps> = ({ services }) => {

    const [currentIndex, setCurrentIndex] = useState(0);
    const [isBeginning, setIsBeginning] = useState(true);
    const [isEnd, setIsEnd] = useState(false);

    const swiperRef = useRef<SwiperClass | null>(null);

    return (
        <section className={`${styles.wrapper} py-10 pt-20 md:pt-20 px-4 relative`}>
            <div className={`${styles.textBGWrapper} bg-wrapper`}>
                <h2 className={`${styles.textBG} text-3xl font-semibold`}>Services</h2>
            </div>
            <div className=" mb-10 relative px-4 pt-8">

                <div className="absolute top-0 right-4 flex gap-2 ">
                    <button
                        aria-label="Prev slide"
                        className={`swiper-button-prev-service-custom p-2 rounded transition-opacity ${isBeginning ? "opacity-30 pointer-events-none" : "opacity-100"
                            }`}
                    >
                        <ArrowIcon
                            direction="left"
                            color={isBeginning ? "#cccccc" : "#111111"}
                            backgroundColor="#eeeeee"
                            size={35}
                        />
                    </button>

                    <button
                        aria-label="Next slide"
                        className={`swiper-button-next-service-custom p-2 rounded transition-opacity ${isEnd ? "opacity-30 pointer-events-none" : "opacity-100"
                            }`}
                    >
                        <ArrowIcon
                            direction="right"
                            color={isEnd ? "#cccccc" : "#ffffff"}
                            backgroundColor="#008BCE"
                            size={35}
                        />
                    </button>

                </div>
            </div>
            <div className="xl:max-w-6xl 2xl:max-w-7xl mx-auto">

                <Swiper
                    onSwiper={(swiper) => {
                        swiperRef.current = swiper;
                        setIsBeginning(swiper.isBeginning);
                        setIsEnd(swiper.isEnd);
                    }}
                    onSlideChange={(swiper) => {
                        setCurrentIndex(swiper.activeIndex);
                        setIsBeginning(swiper.isBeginning);
                        setIsEnd(swiper.isEnd);
                    }}
                    navigation={{
                        nextEl: '.swiper-button-next-service-custom',
                        prevEl: '.swiper-button-prev-service-custom',
                    }}
                    pagination={{ clickable: true }}
                    modules={[Autoplay, Navigation]}
                    spaceBetween={20}
                    slidesPerView={1}
                    breakpoints={{
                        640: {
                            slidesPerView: 2,
                        },
                        768: {
                            slidesPerView: 2,
                        },

                        1024: {
                            slidesPerView: 2,
                        },
                    }}
                    className="w-full"
                >
                    {services.map((service) => (
                        <SwiperSlide key={service.id} className={styles.swiperCard}>
                            <div className="overflow-hidden shadow-lg text-white p-4">
                                <Image
                                    src={`${process.env.NEXT_PUBLIC_STRAPI_API_BASE || ''}${service.FeaturedImage.url}`}
                                    alt={service.Title}
                                    width={400}
                                    height={220}
                                    className="rounded-md object-cover mb-10"
                                />
                                <h3 className="text-lg font-bold mt-2">{service.Title}</h3>
                                <p className="text-sm mt-5 mb-4">{service.Description}</p>
                                <a href={service.ButtonLink}>
                                    <button className="bg-[#008BCE] hover:bg-[#00a2e5] text-white px-4 py-2 rounded mt-4 text-sm">
                                        {service.ButtonText}
                                    </button>
                                </a>
                            </div>
                        </SwiperSlide>
                    ))}
                </Swiper>
            </div>
        </section>
    );
};

export default ServiceCarousel;
