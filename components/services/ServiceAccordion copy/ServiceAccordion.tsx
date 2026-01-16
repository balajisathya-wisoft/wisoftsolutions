"use client"

import Image from "next/image"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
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
  const [activeIndex, setActiveIndex] = useState(0)

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: `+=${items.length * 100}vh`,
          scrub: 0.5,
          pin: true,
          anticipatePin: 1,
        },
      })

      cardRefs.current.forEach((el, index) => {
        if (!el) return
        tl.to(
          el,
          {
            y: 0,
            duration: 0.5,
            onStart: () => setActiveIndex(index),
          },
          index
        )
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [items])

  const handleManualOpen = (index: number) => {
    setActiveIndex(index)
  }

  return (
    <section ref={sectionRef} className={styles.stickyWrap}>
      <div className="bg-[#0B0B0F] text-white px-4 md:px-10 pt-16 w-full">
        <div className="xl:max-w-6xl 2xl:max-w-7xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-semibold mb-4">{title}</h2>
          <div
            className="text-gray-300 mb-10"
            dangerouslySetInnerHTML={{ __html: intro }}
          />
        </div>

        <Accordion
          type="single"
          collapsible
          value={`item-${items[activeIndex].id}`}
          onValueChange={(val) => {
            const index = items.findIndex((item) => `item-${item.id}` === val)
            if (index !== -1) handleManualOpen(index)
          }}
          className="xl:max-w-6xl 2xl:max-w-7xl mx-auto space-y-6 px-0"
        >
          {items.map((item, index) => (
            <AccordionItem
              key={item.id}
              value={`item-${item.id}`}
              ref={(el) => {
                cardRefs.current[index] = el;
              }}
              className="group relative overflow-hidden bg-[#13131A] rounded-md shadow-lg text-white"
              style={{
                transform: "translateY(0)",
                transition: "transform 0.5s ease-in-out",
              }}
            >
              <div className="absolute left-0 top-0 h-full w-1 bg-gradient-to-b from-blue-500 to-cyan-400 rounded-l-md group-hover:w-2 transition-all duration-300" />
              <AccordionTrigger className="relative z-10 pl-6 pr-4 py-4 text-lg md:text-xl font-medium text-white text-left">
                {item.Title}
              </AccordionTrigger>
              <AccordionContent className="relative z-10 pl-6 pr-4 pb-6">
                <div className="md:flex md:items-start md:gap-8">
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
                        width={357}
                        height={343}
                        className="rounded-md"
                      />
                    </div>
                  )}
                </div>
                {item.ReadMoreLink && (
                  <a
                    href={item.ReadMoreLink}
                    className="mt-4 inline-block text-blue-400 hover:underline"
                  >
                    Read More
                  </a>
                )}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  )
}
