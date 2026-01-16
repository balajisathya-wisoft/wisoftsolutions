"use client"

import Image from "next/image"
import { useEffect, useRef } from "react"
import gsap from "gsap"
import ScrollTrigger from "gsap/ScrollTrigger"
import styles from "./ServiceAccordionSection.module.css"

gsap.registerPlugin(ScrollTrigger)

interface AccordionItemData {
    id: number
    Title: string
    Content: string
    ReadMoreLink?: string | null
    Image?: {
        data: {
            attributes: {
                url: string
                name: string
            }
        } | null
    }
}

interface ServiceAccordionProps {
    title: string
    intro: string
    items: AccordionItemData[]
}

export default function ServiceAccordionSection({
    title,
    intro,
    items,
}: ServiceAccordionProps) {
    const sectionRef = useRef<HTMLDivElement | null>(null)

    useEffect(() => {
        const sections = gsap.utils.toArray(".accordion-item") as HTMLElement[]

        sections.forEach((section, i) => {
            ScrollTrigger.create({
                trigger: section,
                start: window.innerWidth > 768 ? "top 75px" : "top 75px", 
                end: "bottom top",
                pin: true,
                pinSpacing: false,
            })
        })

        return () => {
            sections.forEach((section) => {
                ScrollTrigger.getById(`accordion-item-${section.dataset.id}`)?.kill()
            })
        }
    }, [])

    return (
        <section className={`${styles.wrapper} py-10 pt-5 md:pt-10  xl:pt-20`}>
            <div className="xl:max-w-6xl 2xl:max-w-7xl mx-auto px-4  md:px-14 lg:px-4 py-5">
                <h2 className={`${styles.main_title} mb-4`}>{title}</h2>
                <div dangerouslySetInnerHTML={{ __html: intro }} className={`${styles.sub_text} mb-4`}></div>
            </div>
            <div ref={sectionRef} className={`${styles.wrapper} card_wrapper`}>
                {items.map((item) => (
                    <div key={item.id} className="accordion-item grid auto-rows-auto grid-cols-2 relative">
                        <div className={`${styles.head_part} col-span-2 bg-gray-200 p-4 text-left px-4 md:px-14 lg:px-0`}>
                            <div className="xl:max-w-6xl 2xl:max-w-7xl mx-auto h-full flex items-center justify-between px-4">
                                <h2 className="text-3xl font-semibold">{item.Title}</h2>
                            </div>
                        </div>
                        <div className={`${styles.body_part} col-span-2 row-start-2 `}>
                            <div className="xl:max-w-6xl 2xl:max-w-7xl mx-auto px-4 md:px-14 lg:px-0">
                                <div className={`${styles.body_part_grid} grid grid-cols-3 `} >
                                    <div className=" col-span-3 md:col-span-2 lg:col-span-2 text-sm text-gray-300 pr-4 leading-relaxed flex flex-col justify-center md:px-4 xl:px-0">
                                        <div
                                            className={`${styles.content} mb-4`}
                                            dangerouslySetInnerHTML={{ __html: item.Content }}
                                        ></div>
                                        {item.ReadMoreLink && (
                                            <a href={item.ReadMoreLink} className="text-white underline font-medium hover:text-blue-300 transition">
                                                Read More
                                            </a>
                                        )}
                                    </div>
                                    <div className={`${styles.featured_image_wrapper} hidden md:block lg:block col-span-3 md:col-span-1 lg:col-span-1 `}>
                                        {item.Image?.data?.attributes?.url && (
                                            <Image
                                                src={`${process.env.NEXT_PUBLIC_STRAPI_API_BASE || ''}${item.Image.data.attributes.url}`}
                                                alt={item.Image.data.attributes.name}
                                                width={400}
                                                height={300}
                                                className={`${styles.FeaturedImage} rounded-lg object-contain`}
                                            />
                                        )}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

        </section>
    )
}
