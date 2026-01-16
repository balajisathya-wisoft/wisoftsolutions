'use client';

import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Link } from 'lucide-react';
import Image from 'next/image';
import style from "./testimonials.module.css"
import YouTubeModal from '@/components/popups/YouTubeModal/YouTubeModal';
import { PlayButtonIcon } from '@/components/ui/PlayButtonIcon/PlayButtonIcon';
import gsap from "gsap";

type TestimonialData = {
    id: number;
    MainTitle: string;
    Testimonials: {
        id: number;
        Name: string;
        Designation: string;
        Testimonial: string;
        YouTubeURL?: string;
        ProfileImage: {
            url: string;
        };
    }[]
};

type Props = {
    data: TestimonialData;
};

var interval: NodeJS.Timeout | null = null;

export default function TestimonialSlider({ data }: Props) {

    const [isOpen, setIsOpen] = useState(false);
    const [isHovered, setIsHovered] = useState(false);

    const quoteRef = useRef<HTMLParagraphElement>(null);
    const nameRef = useRef<HTMLParagraphElement>(null);
    const imageRef = useRef<HTMLDivElement>(null);
    const intervalRef = useRef<NodeJS.Timeout | null>(null);



    const testimonials = useMemo(() => {
        return data.Testimonials.map((t) => ({
            name: t.Name,
            designation: t.Designation,
            quote: t.Testimonial,
            image: t.ProfileImage?.url ?? '/fallback.jpg',
            youtube: t.YouTubeURL ?? null,
        }));
    }, [data]);


    useEffect(() => {
        if (testimonials.length === 0) return;

        intervalRef.current = setInterval(() => {
            setIndex((prev) => (prev + 1) % testimonials.length);
        }, 5000);

        return () => {
            if (intervalRef.current) {
                clearInterval(intervalRef.current);
            }
        };
    }, [testimonials]);

    const [index, setIndex] = useState(0);
    const t = testimonials[index];

    useLayoutEffect(() => {
        const tl = gsap.timeline();

        tl.fromTo(
            quoteRef.current,
            { opacity: 0, y: 20 },
            { opacity: 1, y: 0, duration: 0.6, ease: 'power2.out' }
        )
            .fromTo(
                nameRef.current,
                { opacity: 0, y: 20 },
                { opacity: 1, y: 0, duration: 0.6, ease: 'power2.out' },
                "-=0.3"
            )
            .fromTo(
                imageRef.current,
                { opacity: 0, scale: 0.95 },
                { opacity: 1, scale: 1, duration: 0.6, ease: 'power2.out' },
                "-=0.6"
            );
    }, [index]);


    return (
        <section className={`${style.wrapper} w-full px-4 py-4 lg:py-16 lg:px-0 `}>
            <div className="xl:max-w-6xl 2xl:max-w-7xl mx-auto lg:px-4">
                <div className="grid grid-cols-1 md:grid-cols-2 overflow-hidden">
                    <div className='text-white px-8 pl-0 pb-10  md:py-10 lg:py-12 flex flex-col justify-between gap-12'>
                        <h2
                            className="text-3xl font-bold leading-tight"
                            dangerouslySetInnerHTML={{ __html: data.MainTitle }}
                        />
                    </div>
                    <div className={` px-2 lg:px-8 lg:py-12 grid md:place-items-center lg:place-items-end relative `}>
                        <div className={`${style.google_review_wrapper} justify-end  shadow-md px-4 py-4 rounded-md flex items-center gap-3 relative`}>
                            <Image src="/images/logo/google.png" className={style.google_icon} alt="Google" width={20} height={20} />
                            <div>
                                <p className="text-xs text-gray-500">Google</p>
                                <p className="text-sm font-semibold">Business Review</p>
                            </div>
                            <div className="ml-2 font-bold text-sm text-black"> <div>4.8 </div> <div>⭐⭐⭐⭐⭐</div></div>
                            <div className="review-map-link">
                                <a href='https://www.google.com/maps/place/Wisoft+Solutions+-+SEO+%26+Digital+Marketing+Agency+in+Dubai/@25.1628813,55.2327417,1020m/data=!3m1!1e3!4m8!3m7!1s0x3e5f5db2434b5493:0xefb7be405139d168!8m2!3d25.1628765!4d55.2353166!9m1!1b1!16s%2Fg%2F11bbwnyjws?authuser=0&entry=ttu&g_ep=EgoyMDI1MDczMC4wIKXMDSoASAFQAw%3D%3D' target='__blank__'>
                                    <Image src="/images/icons/arrow.png" alt="Google" width={20} height={20} />
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 overflow-hidden">
                    {/* Left: Text Section */}

                    <div className="text-white px-8  md:pl-0 lg:pl-0 lg:py-12 flex flex-col justify-between gap-12 order-2 md:order-1  lg:order-1">

                        <div className={`${style.quote_wrapper} grid gap-8`}>
                            <Image src="/images/icons/quote.png" alt="Google" width={100} height={100} />
                            <p ref={quoteRef} className="text-sm leading-relaxed text-gray-300">‘{t.quote}’</p>
                        </div>

                        <div className="grid grid-cols-2 max-w-[100px] gap-2">
                            <button
                                onClick={(interval: any) => {
                                    if (intervalRef.current) clearInterval(intervalRef.current);
                                    setIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length)

                                }}
                                aria-label="Next slide"
                                className="bg-white text-black w-8 h-8 flex items-center justify-center"
                            >
                                <ChevronLeft size={16} />
                            </button>
                            <button
                                onClick={(interval: any) => {
                                    if (intervalRef.current) clearInterval(intervalRef.current);
                                    setIndex((prev) => (prev + 1) % testimonials.length);
                                }}
                                aria-label="Prev slide"
                                className="bg-[#00AEEF] text-white w-8 h-8 flex items-center justify-center"
                            >
                                <ChevronRight size={16} />
                            </button>
                        </div>
                    </div>

                    {/* Right: Media Section */}
                    <div className="px-0 py-8 lg:px-8 lg:py-12 grid place-items-center relative order-1 md:order-2 lg:order-2">
                        <div className={`${style.playbtn} grid gap-6 place-items-center lg:place-items-start `}
                            onClick={() => {
                                if (intervalRef.current) clearInterval(intervalRef.current);
                                setIsOpen(true);
                            }}
                            onMouseEnter={() => setIsHovered(true)}
                            onMouseLeave={() => setIsHovered(false)}
                        >
                            <div ref={imageRef} className="relative w-[260px] h-[300px] rounded-xl overflow-hidden">

                                <Image className="w-full h-full object-cover" src={process.env.NEXT_PUBLIC_STRAPI_API_BASE + t.image} alt={t.name} width={100} height={100} unoptimized />
                                {t.youtube && (
                                    <button aria-label="Play Button" className="absolute top-2 right-2 z-10 rounded-full p-2 ">
                                        <PlayButtonIcon hovered={isHovered} />
                                    </button>
                                )}
                            </div>

                            <div ref={nameRef} className={`${style.testimonial_info} text-center flex flex-col gap-2 justify-center items-center`}>
                                <p className="font-bold text-lg text-black name">{t.name}</p>
                                <span className='text-black'>|</span>
                                <p className="text-sm text-gray-600 designation">{t.designation}</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <YouTubeModal
                videoId={t.youtube}// Replace with your own video ID
                open={isOpen}
                onOpenChange={setIsOpen}
            />
        </section>
    );
}
