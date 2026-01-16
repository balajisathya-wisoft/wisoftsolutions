"use client"

import Image from "next/image"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion-custom"
import { useEffect, useLayoutEffect, useRef, useState } from "react"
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
  const cardRefs = useRef<(HTMLDivElement | null)[]>([])
  const [activeIndex, setActiveIndex] = useState(-1);
  const sectionWrapperRef = useRef<HTMLDivElement | null>(null);


  const handleManualOpen = (index: number) => {
    setActiveIndex(index)
  }

  const handleClose = () => {
    setActiveIndex(-1)
  }

  /* eslint-disable react-hooks/exhaustive-deps */
  useEffect(() => {
    if (!sectionRef.current || cardRefs.current.length === 0) return;

    let sectionEl = sectionRef.current;

    const totalItems = cardRefs.current.length;

    ScrollTrigger.create({
      id: "accordion-pin",
      trigger: sectionEl,
      start: "top-=55 top",
      end: () => `+=${(totalItems + 1) * window.innerHeight}`,
      pin: true,
      pinSpacing: true,
      scrub: 1,
      snap: {
        snapTo: (value) => Math.round(value * totalItems) / totalItems,
        duration: 0.6,
        ease: "power2.out",
      },
      onUpdate: (self) => {
        const progress = self.progress;
        const index = Math.floor(progress * totalItems);

        if (index !== activeIndex && index < totalItems) {
          setActiveIndex(index);
        }
      },
      onLeave: (self) => {
        if (self.direction === 1 && activeIndex < items.length - 1) {
          setActiveIndex(-1);
        }
      },
      onLeaveBack: () => {
        setActiveIndex(-1);
      },
    });

    const endValue = () => `+=${(totalItems + 1) * window.innerHeight}`;


    return () => {
      ScrollTrigger.getById("accordion-pin")?.kill();
    };
  }, [items]);
  /* eslint-enable react-hooks/exhaustive-deps */

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {

    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <>
      <section

        className={`${styles.stickyWrap} pb-10 lg:pb-12 h-[${items.length * 100}vh]`}
      >
        <div className=" text-white px-4 md:px-10  pt-16  w-full">
          <div className="xl:max-w-6xl 2xl:max-w-7xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-semibold mb-4 pb-4">{title}</h2>
            <div
              className="text-white-300 mb-10"
              dangerouslySetInnerHTML={{ __html: intro }}
            />
          </div>
        </div>

        <div ref={sectionRef} className={`xl:max-w-6xl 2xl:max-w-7xl mx-auto ${styles.accordion_wrapper} `}>

          <Accordion
            type="single"
            collapsible

            value={activeIndex !== -1 ? `item-${items[activeIndex].id}` : ""}
            onValueChange={(val) => {
              const clickedIndex = items.findIndex((item) => `item-${item.id}` === val);
              if (clickedIndex === activeIndex) {
                handleClose();
              } else {
                handleManualOpen(clickedIndex);
              }
            }}
            className="space-y-6 px-0"
          >
            {items.map((item, index) => (
              <AccordionItem
                key={item.id}
                value={`item-${item.id}`}
                ref={(el) => {
                  cardRefs.current[index] = el;
                }}
                className={`${items.length === index + 1 ? "last_item" : ""} group relative overflow-hidden  text-white mb-0 border-0`}
                style={{
                  transform: "translateY(0)",
                  transition: "transform 0.5s ease-in-out",
                }}
              >
                <div className="h-full w-1  group-hover:w-2 transition-all duration-300" />
                <AccordionTrigger className={`${styles.accordin_item_trigger} relative z-10 pl-6 pr-4 py-4 pl-4 md:pl-4 text-lg md:text-xl font-medium text-white text-left `} >
                  {item.Title}
                </AccordionTrigger>
                <AccordionContent className="relative z-10 pl-6 pr-4 pb-6 pl-4 md:pl-4">
                  <div className="md:flex md:items-start md:gap-8 py-10">
                    <div
                      className="text-gray-300 space-y-4 text-sm md:text-base"
                      dangerouslySetInnerHTML={{ __html: item.Content }}
                    />
                    {item?.Image?.data && (
                      <div className="mt-6 md:mt-0 shrink-0">
                        <Image
                          src={
                            process.env.NEXT_PUBLIC_STRAPI_API_BASE
                              ? `${process.env.NEXT_PUBLIC_STRAPI_API_BASE}${item.Image.data.attributes.url}`
                              : item.Image.data.attributes.url
                          }
                          alt={item.Image.data.attributes.name}
                          width={250}
                          height={250}
                          className="rounded-md"
                        />
                      </div>
                    )}
                  </div>

                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>

        </div>
      </section>

    </>
  )
}
