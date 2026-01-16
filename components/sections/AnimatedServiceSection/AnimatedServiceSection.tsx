'use client';

import { useEffect, useRef, useState, useLayoutEffect } from 'react';
import Image from 'next/image';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import styles from './AnimatedServiceSection.module.css';
import dynamic from 'next/dynamic';
import { CtaButton } from '@/components/ui/CTAButton/CtaButton';
// @ts-ignore
import throttle from 'lodash/throttle';


const ServiceCarousel = dynamic(() => import('../ServiceCarousel/ServiceCarousel'), { ssr: false });
gsap.registerPlugin(ScrollTrigger);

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

export default function AnimatedServiceSection({ services }: { services: ServiceItem[] }) {

    const [isMobile, setIsMobile] = useState(false);

    const sectionRef = useRef<HTMLDivElement>(null);
    const [activeIndex, setActiveIndex] = useState(0);
    const titleRef = useRef<HTMLHeadingElement>(null);
    const imageRef = useRef<HTMLDivElement>(null);
    const contentRef = useRef<HTMLDivElement>(null);
    const buttonRef = useRef<HTMLDivElement>(null);
    const lastIndexRef = useRef<number>(-1);
    const lastAnimatedIndexRef = useRef<number>(-1);
    const base = process.env.NEXT_PUBLIC_STRAPI_API_BASE || '';

    const throttledSetIndex = useRef(
        throttle((index: number) => {
            setActiveIndex(index);
        }, 300)
    ).current;



    useEffect(() => {
        const checkMobile = () => setIsMobile(window.innerWidth <= 768);
        checkMobile();
        window.addEventListener('resize', checkMobile);
        return () => window.removeEventListener('resize', checkMobile);
    }, []);

    useLayoutEffect(() => {
        if (isMobile || !sectionRef.current) return;

        const isIPad = (() => {
            if (typeof window === "undefined") return true;

            const ua = navigator.userAgent;
            const isiOS = /iPad|iPhone|iPod/.test(ua);
            const isMacTouch = /Macintosh/.test(ua) && navigator.maxTouchPoints > 1;


            const width = Math.min(window.innerWidth, window.innerHeight);
            const height = Math.max(window.innerWidth, window.innerHeight);


            const isTabletSize = width >= 768 && width <= 1366 && height <= 1366;

            return isTabletSize;
        })();


        if (isIPad) return;

        const ctx = gsap.context(() => {
            const totalSteps = services.length;
            const stepHeight = window.innerHeight;

            /*gsap.to({}, {
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: 'top top',
                    end: `+=${totalSteps * stepHeight * 0.5}`,
                    scrub: 1.5,
                    pin: true,
                    onUpdate: (self) => {
                        const index = Math.min(totalSteps - 1, Math.floor(self.progress * totalSteps));
                        if (index !== lastIndexRef.current) {
                            lastIndexRef.current = index;
                            throttledSetIndex(index);
                        }
                    },
                },
            });*/
            const count = services.length;
            const tl = gsap.timeline({
                scrollTrigger: {
                    trigger: sectionRef.current!,
                    start: "top top",
                    end: `+=${count * window.innerHeight * 0.5}`,
                    scrub: 1.5,
                    pin: true,
                    markers: false,
                    onLeave: () => setActiveIndex(count - 1)
                }
            });

            services.forEach((_, i) => {
                const pos = (i + 0.5) / count;
                tl.call(() => setActiveIndex(i), undefined, pos);
            });

            tl.to({}, { duration: 0.2 });


        }, sectionRef);

        return () => {
            ctx.revert();
        };
    }, [services.length, isMobile]);


    useLayoutEffect(() => {

        if (isMobile || lastAnimatedIndexRef.current === activeIndex) return;

        lastAnimatedIndexRef.current = activeIndex;

        const tl = gsap.timeline();
        tl.fromTo(titleRef.current, { opacity: 0 }, { opacity: 1, duration: 0.3, ease: 'power2.out' })
            // tl.fromTo(titleRef.current, { opacity: 0, y: 0 }, { opacity: 1, y: 0, duration: 0.5 })
            .fromTo(imageRef.current, { opacity: 0 }, { opacity: 1, duration: 0.3 }, '-=0.3')
            .fromTo(contentRef.current, { opacity: 0 }, { opacity: 1, duration: 0.3, ease: 'power2.out' }, '-=0.3')
            .fromTo(buttonRef.current, { opacity: 0 }, { opacity: 1, duration: 0.3, ease: 'power2.out' }, '-=0.3');


    }, [activeIndex, isMobile]);

    const isEven = activeIndex % 2 === 0;
    const currentService = services[activeIndex];
    const imageUrl = currentService.FeaturedImage?.url || '';

    
    const currentUrl =
        (services[activeIndex]?.FeaturedImage?.url && `${base}${services[activeIndex].FeaturedImage.url}`) || '';
    const nextIndex = (activeIndex + 1) % services.length;
    const nextUrl =
        (services[nextIndex]?.FeaturedImage?.url && `${base}${services[nextIndex].FeaturedImage.url}`) || '';

    return (
        <>
            <section ref={sectionRef} className={`${styles.wrapper} relative hidden lg:block`}>
                <div className={styles.ballGlow}></div>
                <div>
                    <div className="grid grid-cols-2 gap-0 auto-rows-auto bg-gradient-to-br border-white/10">
                        {/* Title Row */}
                        <div className={`${styles.service_main_header_block} col-span-2 bg-white/5 rounded flex items-center justify-center text-center shadow-lg`}>
                            <div className="xl:max-w-6xl 2xl:max-w-7xl mx-auto  pt-10">
                                <h1 className={`${styles.main_background_text} text-white  font-semibold tracking-wide`}>
                                    Services
                                </h1>
                            </div>
                        </div>

                        {/* Title and Image */}
                        <div className={`${styles.service_title_and_image} col-span-2 bg-white/5 shadow-lg text-white h-60 border-t border-r border-white/50`}>
                            <div className="xl:max-w-6xl 2xl:max-w-7xl mx-auto h-full w-full">
                                <div className="grid grid-cols-2 gap-0 h-full w-full relative">
                                    <div className={`flex ${isEven ? 'flex-col pr-20 border-r border-r-white/50 border-l-white/0 items-end justify-center' : 'order-2 pl-20 border-l border-l-white/50 border-r-white/0 items-center justify-center'}`}>
                                        <h2
                                            ref={titleRef}
                                            className={`${styles.main_title} text-white ${isEven ? "text-right" : "text-left"} leading-snug px-4`}
                                        >
                                            {currentService.Title}
                                        </h2>
                                    </div>
                                    <div ref={imageRef} className={`relative ${isEven ? '' : 'order-1'}`}>
                                        <div className={`${styles.imageWrapper} ${isEven ? "" : styles.image_left} relative`}>
                                           
                                            <Image
                                                key={currentUrl} 
                                                src={currentUrl}
                                                alt={services[activeIndex]?.Title || 'Service image'}
                                                width={700}
                                                height={300}
                                                priority={activeIndex === 0}        
                                                // @ts-ignore
                                                fetchPriority={activeIndex === 0 ? 'high' : 'auto'}
                                                sizes="(min-width: 1024px) 700px, 100vw"
                                                className={`${styles.image_service} object-cover block`}
                                            />

                                            <Image
                                                key={`prefetch-${nextUrl}`}         
                                                src={nextUrl}
                                                alt=""                              
                                                width={700}
                                                height={300}
                                                priority={false}                    
                                                loading="eager"                     
                                                // @ts-ignore
                                                fetchPriority="high"                
                                                sizes="(min-width: 1024px) 700px, 100vw"
                                                aria-hidden="true"
                                                className="absolute inset-0 opacity-0 pointer-events-none select-none" 
                                            />
                                        </div>

                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Description and Button */}
                        <div className={`${styles.service_des_and_btn} col-span-2 bg-white/5 shadow-lg text-white h-60 border-t border-b border-r border-white/50 `} >
                            <div className="xl:max-w-6xl 2xl:max-w-7xl mx-auto h-full w-full">
                                <div className="grid grid-cols-2 gap-0 h-full w-full">
                                    <div className={`flex items-center justify-center ${isEven ? 'order-1 border-r border-r-white/50' : 'order-2 border-l border-l-white/50'}`}>
                                    </div>
                                    <div className={`flex items-center justify-start px-6 ${isEven ? 'order-2' : 'order-1'}`}>
                                        <div className={`flex flex-col items-left justify-center gap-5 h-full ${isEven ? 'pl-18' : 'pr-18'}`}>
                                            <div ref={contentRef} className="content">
                                                <p className={`${isEven ? 'text-left' : 'text-right'} text-white text-sm md:text-base ${styles.text_limit}` }>
                                                    {currentService.Description}
                                                </p>
                                            </div>
                                            <div ref={buttonRef} className={`${isEven ? 'text-left' : 'text-right'}`}>
                                                <CtaButton text={currentService.ButtonText} href={currentService.ButtonLink} className="cta-button" />
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}
