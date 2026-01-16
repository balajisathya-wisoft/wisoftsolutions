'use client'

import Image from 'next/image';
import { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';
import styles from './DifferentiatorSection.module.css';

gsap.registerPlugin(ScrollTrigger);

interface IconAttributes {
  url: string;
  name: string;
}

interface Item {
  id: number;
  Title: string;
  Description: string;
  Icon: {
    data: {
      attributes: IconAttributes;
    } | null;
  };
}

interface DifferentiatorProps {
  title: string;
  description: string;
  items: Item[];
}

export default function DifferentiatorSection({ title, description, items }: DifferentiatorProps) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const cardGridRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {

    if (window.innerWidth < 1100) return;

    const section = sectionRef.current;
    const cardGrid = cardGridRef.current;
    if (!section || !cardGrid) return;

    const ctx = gsap.context(() => {
      const pinDistance = window.innerHeight * 1.5;

      const timeline = gsap.timeline({
        scrollTrigger: {
          id: 'differentiator-section',
          trigger: section,
          start: 'top',
          end: `+=${pinDistance}`,
          pin: true,
          pinSpacing: true,
          scrub: 0.5,
          markers: false,
        },
      });

      timeline.fromTo(
        cardGrid,
        { x: 1800 },
        { x: 0, ease: 'power2.out' },
        'start'
      );
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className={`${styles.differentiator_section} relative overflow-hidden pb-10 md:py-30 md:pt-30 xl:py-20 px-4 md:px-8 text-white`}
    >
      <div ref={contentRef} className="xl:max-w-6xl 2xl:max-w-7xl mx-auto xl:h-full flex flex-col justify-center px-4">
        <div className="mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">{title}</h2>
          <div
            className="text-gray-300 max-w-3xl"
            dangerouslySetInnerHTML={{ __html: description }}
          />
        </div>

        <div
          ref={cardGridRef}
          className="grid md:grid-cols-2 xl:grid-cols-4 gap-6 card-grid"
        >
          {items.map((item, index) => (
            <div
              key={item.id}
              ref={(el) => {
                cardRefs.current[index] = el;
              }}
              className="bg-[url('/images/services/differentiator-section/grid-pattern.webp')] bg-cover bg-center border-4 border-[#008BCE] rounded-2xl p-6 shadow-lg text-white backdrop-blur-sm transition-transform duration-300 "
            >
              {item.Icon?.data?.attributes.url && (
                <div className="mb-4">
                  <Image
                    src={`${process.env.NEXT_PUBLIC_STRAPI_API_BASE}${item.Icon.data.attributes.url}`}
                    alt={item.Icon.data.attributes.name}
                    width={40}
                    height={40}
                    className={styles.items_icons}
                  />
                </div>
              )}
              <h3 className="text-lg font-semibold text-left mb-2">{item.Title}</h3>
              <div
                className="text-sm text-left text-gray-300"
                dangerouslySetInnerHTML={{ __html: item.Description }}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
