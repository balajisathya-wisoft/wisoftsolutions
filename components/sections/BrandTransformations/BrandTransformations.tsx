'use client';

import Image from 'next/image';
import styles from './BrandTransformations.module.css';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay } from 'swiper/modules';
import 'swiper/css';
import { useMediaQuery } from 'react-responsive';
import { iLoveGlitter  } from "@/lib/fonts"; 
import partners from "@/lib/data/partnersLogo.json";

interface BrandTransformationsProps {
    data: {

        YearsText: string;
        Headline: string;
        BackgroundImage: {
            data: {
                attributes: { url: string };
            };
        };
        PartnerLogos: {
            data: {
                id: number;
                attributes: {
                    url: string;
                    name: string;
                    alternativeText?: string;
                };
            }[];
        };
    };
    padding_bottom?: any;
}

export default function BrandTransformations({
    data,
    padding_bottom = 'xl:pb-60'  
}: BrandTransformationsProps) {

    const cmsBase = process.env.NEXT_PUBLIC_STRAPI_API_BASE;

    const backgroundUrl = `${cmsBase}${data?.BackgroundImage?.data?.attributes?.url}`;
    const collageImage = '/images/home/brand/mask.webp'; // replace this with your own image path

    const isMobile = useMediaQuery({ maxWidth: 1024 });

    return (
        <section className={`${styles.wrapper} brands-vertical-slider relative px-4 pt-10 pb-0  md:py-30 md:pb-10 xl:pt-60 xl:px-6 overflow-hidden ${padding_bottom}`}>

            <div className="xl:max-w-6xl 2xl:max-w-7xl mx-auto  lg:px-4 relative z-10 grid grid-cols-1 md:grid-cols-12 gap-y-20 lg:gap-0 items-center ">

                <div className="col-span-12 lg:col-span-6 flex flex-row items-center justify-center relative">
                    <Image
                        src={'/images/services/experince/ball_glow.webp'}
                        alt="Swirl Background"
                        fill
                        className={`${styles.backgroundImage} object-contain object-center z-0 pointer-events-none`}
                        style={{ opacity: 0.3 }}
                    />
                    <div
                        className={styles.maskedNumber}
                        style={{
                            backgroundImage: `url('${collageImage}')`,
                        }}
                    >
                        {data?.YearsText?.split(' ')[0]}
                    </div>
                    <span className={`${styles.year} ${iLoveGlitter.className} text-white text-3xl font-bold -mt-4 absolute`}>
                        {data?.YearsText?.split(' ')[1]}
                    </span>
                </div>
                <div className="col-span-12 lg:col-span-4 flex flex-col lg:flex-row items-center justify-around gap-10 md:gap-15 lg:gap-2 ">

                    <div className="">
                        <h2
                            className="text-white text-center lg:text-left text-3xl sm:text-4xl font-bold leading-snug"
                            dangerouslySetInnerHTML={{ __html: data?.Headline }}
                        />
                    </div>
                </div>
                <div className="col-span-12 lg:col-span-2 flex flex-col lg:flex-row items-center justify-around gap-10 md:gap-15 lg:gap-2 ">

                    <Swiper
                        key={isMobile ? 'horizontal' : 'vertical'} // forces re-render
                        direction={isMobile ? 'horizontal' : 'vertical'}
                        modules={[Autoplay]}
                        slidesPerView={3}
                        spaceBetween={10}
                        loop={true}
                        speed={2000}
                        autoplay={{ delay: 5, disableOnInteraction: false, pauseOnMouseEnter: true }}
                        breakpoints={{
                            640: { slidesPerView: 4 },
                            768: { slidesPerView: 4 },
                            1024: { slidesPerView: 4 },
                        }}
                        className={`w-full ${isMobile ? 'h-[160px]' : 'h-[300px]'}`}
                    >
                        {partners.partners.map((logo) => (
                            <SwiperSlide key={logo.id}>
                                <div className="flex justify-center lg:px-6">
                                    <Image
                                        src={`${logo.logoUrl}`}
                                        alt={logo.name}
                                        width={120}
                                        height={300}
                                        loading="lazy"
                                        className={`${styles.partnerLogo} object-contain`}
                                    />
                                </div>
                            </SwiperSlide>
                        ))}
                    </Swiper>

                </div>
            </div>

        </section>
    );
}
