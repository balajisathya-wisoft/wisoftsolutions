'use client'

import { Swiper, SwiperSlide, SwiperClass } from 'swiper/react'
import { Navigation } from 'swiper/modules'
import 'swiper/css'
import 'swiper/css/navigation'

import { BlogCard } from '@/components/cards/CaseStudyCard/BlogCard'
import Image from 'next/image'
import style from "./CaseStudyPreviewSection.module.css"
import { useRef, useState, useEffect } from 'react'
import { API_BASE_URL, STRAPI_API_TOKEN } from '@/lib/config'

interface CaseStudyPreviewSectionProps {
    blogs: any;
    title?: string;
    currentBlog?: any;
}

export const CaseStudyPreviewSection = ({ blogs, title = "Other Case Studies", currentBlog = 0 }: CaseStudyPreviewSectionProps) => {



    const [isBeginning, setIsBeginning] = useState(true);
    const [isEnd, setIsEnd] = useState(false);
    const swiperRef = useRef<SwiperClass | null>(null);

    const [blogPosts, setBlogPosts] = useState<any>([]);
    const [loading, setLoading] = useState(true);
    const [page, setPage] = useState(1);
    const [pageCount, setPageCount] = useState(0);
    const [currentSlideIndex, setCurrentSlideIndex] = useState(1);
    const [swiperInstance, setSwiperInstance] = useState<any>(null);
    async function fetchBlogs(page_num = 1) {
        setLoading(true);
        try {
            const res = await fetch(`${API_BASE_URL}/api/case-studies?populate=deep&sort=createdAt:desc&pagination[pageSize]=6&pagination[page]=${page_num}`,
                {
                    headers: {
                        Authorization: `Bearer ${STRAPI_API_TOKEN}`,
                    },
                }
            );
            const data = await res.json();
            setPageCount(data.meta.pagination.pageCount);
            setBlogPosts((prev: any[]) => {
                const merged = [...prev, ...data.data];

                const unique = merged.filter(
                    (item, index, arr) => arr.findIndex((x) => x.id === item.id) === index
                );

                return unique;
            });
            setIsEnd(false);

        } catch (err) {
            console.error("Failed to load blogs", err);
        } finally {
            setLoading(false);
        }
    }


    useEffect(() => {
        fetchBlogs(page);
    }, [page]);

    return (
        <section className={`${style.blogs_Section} text-white pt-10 pb-5 md:pt-15 md:pb-10 lg:py-15 lg:pb-10  `}>
            <div className="xl:max-w-6xl 2xl:max-w-7xl mx-auto px-4">
                <div className=" mb-10 relative">
                    <h2 className="text-3xl font-semibold ">{title}</h2>
                    <div className="absolute top-0 right-4 flex gap-2 ">
                        <button
                            className={`swiper-button-prev-custom ${style.btns} p-2 rounded transition-opacity ${isBeginning ? 'opacity-30 pointer-events-none' : 'opacity-100'}`}
                        >
                            <Image
                                src="/images/services/icons/left.svg"
                                alt="Previous"
                                width={30}
                                height={30}
                            />
                        </button>
                        <button
                            className={`swiper-button-next-custom ${style.btns} p-2 rounded transition-opacity ${isEnd ? 'opacity-30 pointer-events-none' : 'opacity-100'}`}
                        >
                            <Image
                                src="/images/services/icons/right.svg"
                                alt="Next"
                                width={30}
                                height={30}
                            />
                        </button>
                    </div>
                </div>
                <Swiper
                    modules={[Navigation]}
                    navigation={{
                        nextEl: '.swiper-button-next-custom',
                        prevEl: '.swiper-button-prev-custom',
                    }}
                    onSwiper={(swiper) => {
                        swiperRef.current = swiper;
                        setIsBeginning(swiper.isBeginning);
                        setIsEnd(swiper.isEnd);
                        setSwiperInstance(swiper);
                    }}
                    onSlideChange={(swiper) => {
                        setIsBeginning(swiper.isBeginning);
                        setIsEnd(swiper.isEnd);
                        setCurrentSlideIndex(swiper.activeIndex);
                        if (swiper.isEnd) {
                            if (page < pageCount) {
                                setPage(prev => prev + 1);
                            }
                        }
                    }}

                    slidesPerView={1.2}
                    spaceBetween={25}
                    breakpoints={{
                        768: {
                            slidesPerView: 2,
                        },
                        1024: {
                            slidesPerView: 2,
                        },
                    }}
                >
                    {blogPosts?.map((post: any) => {
                        return post?.id !== currentBlog ? <SwiperSlide key={post?.id}>
                            <BlogCard
                                // isLoading={loading}
                                title={post?.attributes?.Title}
                                slug={post?.attributes?.Slug}
                                postType={"case-studies"}
                                imageUrl={`${process.env.NEXT_PUBLIC_STRAPI_API_BASE}${post?.attributes?.thumbnailImage?.data?.attributes?.url !==undefined ? post?.attributes?.thumbnailImage?.data?.attributes?.url : post?.attributes?.CoverImage?.data?.attributes?.url}`}
                            />
                        </SwiperSlide>
                            : <></>
                    }
                    )}
                </Swiper>
            </div>
        </section>
    )
}
