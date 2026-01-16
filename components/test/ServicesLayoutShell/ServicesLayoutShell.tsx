'use client'

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import styles from './ServicesLayoutShell.module.css';

// Register GSAP plugin
gsap.registerPlugin(ScrollTrigger);

interface ServiceItem {
    id: number;
    title: string;
    description: string;
    image: string;
    buttonText: string;
    buttonLink: string;
}

const services: ServiceItem[] = [
    {
        id: 1,
        title: 'Performance Marketing',
        description: 'We deliver digital marketing solutions that resonate with your business.',
        image: '/images/mock/sample.png',
        buttonText: 'View More Works',
        buttonLink: '/',
    },
    {
        id: 2,
        title: 'Digital Marketing Services1',
        description: 'We deliver digital marketing solutions that resonate with your business.',
        image: '/images/mock/sample.png',
        buttonText: 'View More Works',
        buttonLink: '/',
    },
    {
        id: 3,
        title: 'Digital Marketing Services2',
        description: 'We deliver digital marketing solutions that resonate with your business.',
        image: '/images/mock/sample.png',
        buttonText: 'View More Works',
        buttonLink: '/',
    },
    // Add other service items...
];

export default function AnimatedServiceSection() {
    const sectionRef = useRef<HTMLDivElement>(null);
    const [activeIndex, setActiveIndex] = useState(0);
    const titleRef = useRef<HTMLHeadingElement>(null);
    const imageRef = useRef<HTMLDivElement>(null);
    const contentRef = useRef<HTMLDivElement>(null);
    const buttonRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (!sectionRef.current) return;

        const totalSteps = services.length;
        const stepHeight = window.innerHeight;

        gsap.to({}, {
            scrollTrigger: {
                trigger: sectionRef.current,
                start: 'top top',
                end: `+=${totalSteps * stepHeight}`,
                scrub: true,
                pin: true,
                onUpdate: (self) => {
                    const index = Math.min(
                        totalSteps - 1,
                        Math.floor(self.progress * totalSteps)
                    );
                    setActiveIndex(index);
                },
            },
        });
    }, []);

    useEffect(() => {
        const tl = gsap.timeline();
        tl.fromTo(titleRef.current, { opacity: 0, y: 0 }, { opacity: 1, y: 0, duration: 0.5 })
            .fromTo(imageRef.current, { opacity: 0, x: 0 }, { opacity: 1, x: 0, duration: 0.5 }, '-=0.3')
            .fromTo(contentRef.current, { opacity: 0, y: 0 }, { opacity: 1, y: 0, duration: 0.5 }, '-=0.3')
            .fromTo(buttonRef.current, { opacity: 0, scale: 1 }, { opacity: 1, scale: 1, duration: 0.3 }, '-=0.3');
    }, [activeIndex]);

    const isEven = activeIndex % 2 === 0;
    const currentService = services[activeIndex];

    return (
        <section id="animated-service-section" ref={sectionRef} className={`${styles.wrapper} relative  `}>
            <div className="" >
                <div className="grid grid-cols-2 gap-0 auto-rows-auto bg-gradient-to-br border-white/10 ">
                    {/* Title Row */}
                    <div className="col-span-2 bg-white/5 rounded flex items-center justify-center text-center shadow-lg">
                        <div className="xl:max-w-6xl 2xl:max-w-7xl mx-auto py-10 pt-20">
                            <h1 className={`${styles.main_background_text} text-white text-4xl font-semibold tracking-wide`}>
                                Services
                            </h1>
                        </div>
                    </div>

                    {/* Title and Image */}
                    <div className="col-span-2 bg-white/5  shadow-lg text-white h-60 border-t  border-r border-white/50">
                        <div className="xl:max-w-6xl 2xl:max-w-7xl mx-auto h-full w-full">
                            <div className="grid grid-cols-2 gap-0 h-full w-full">
                                <div className={`flex  ${isEven ? 'flex-col pr-20 border-r border-r-white/50 border-l-white/0 items-end justify-center' : 'order-2 pl-20 border-l border-l-white/50 border-r-white/0 items-center justify-center'}`}>
                                    <h2
                                        ref={titleRef}
                                        className={`${styles.main_title} text-white  ${isEven ? "text-right" : "text-left"}  leading-snug px-4 `}
                                    >
                                        {currentService.title}
                                    </h2>
                                </div>
                                <div ref={imageRef} className={`relative ${isEven ? '' : 'order-1'}`}>
                                    <div className={`${styles.imageWrapper} ${isEven ? "" : styles.image_left}`}>
                                        <Image
                                            src={currentService.image}
                                            alt={currentService.title}
                                            width={700}
                                            height={300}
                                            className="object-cover"
                                        />
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Description and Button */}
                    <div className="col-span-2 bg-white/5  shadow-lg text-white h-60 border-t border-b border-r border-white/50">
                        <div className="xl:max-w-6xl 2xl:max-w-7xl mx-auto h-full w-full">
                            <div className="grid grid-cols-2 gap-0 h-full w-full">
                                <div className={`flex items-center justify-center ${isEven ? 'order-1 border-r border-r-white/50' : 'order-2 border-l border-l-white/50'}`}>

                                </div>
                                <div className={`flex items-center justify-start px-6 ${isEven ? 'order-2' : 'order-1'}`}>
                                    <div className={`flex flex-col items-left justify-center gap-5 h-full  ${isEven ? 'pl-18' : 'pr-18'}`}>
                                        <div ref={contentRef} className="content">
                                            <p className={` ${isEven ? 'text-left' : 'text-right'} text-white text-sm md:text-base`} >
                                                {currentService.description}
                                            </p>
                                        </div>
                                        <div ref={buttonRef} className={` ${isEven ? 'text-left' : 'text-right'} `}>
                                            <a href={currentService.buttonLink}>
                                                <button className="bg-[#008BCE] hover:bg-[#00a2e5] text-white px-6 py-3 lg:py-4 rounded-md text-sm">
                                                    {currentService.buttonText}
                                                </button>
                                            </a>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}