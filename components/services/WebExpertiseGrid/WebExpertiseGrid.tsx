import React from "react";
import style from "./WebExpertiseGrid.module.css"
import Image from "next/image";

type ExpertiseList = {
  title: string;
  image: any;
  id?: number;
  href?: string;
};

interface WebExpertiseGridProps {
  data: {
    SectionTitle?: string;
    ExpertiseList: ExpertiseList[];
    id: number;
  }
}

export default function WebExpertiseGrid({
  data,
}: WebExpertiseGridProps) {

  return (
    <section className={`${style.wrapper} relative  `}>
      <div className="xl:max-w-6xl 2xl:max-w-7xl mx-auto px-6 py-16 lg:px-4">
        <h2 className={` ${style.main_title}  mb-8 xl:mb-10  text-white `}>
          {data?.SectionTitle}
        </h2>

        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {data?.ExpertiseList?.map((card, i) => {
            const body = (
              <>
                <div className="aspect-[4/3] w-full overflow-hidden rounded ">
                  <Image 
                   src={`${process.env.NEXT_PUBLIC_STRAPI_API_BASE}${card?.image?.data?.attributes?.url}`}
                   alt={card?.image?.data?.attributes?.alternativeText}
                   className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                   width={100}
                   height={100}
                   unoptimized={true}
                  />
                
                  <div className="pointer-events-none absolute inset-0 rounded-t-2xl  via-black/10 to-transparent" />
                </div>

                <div className=" py-3">
                  <p className={`${style.section_title}`}>{card?.title}</p>
                </div>
              </>
            );

            return (<div
              key={i}
              className="group relative overflow-hidden   shadow-sm"
              aria-label={card?.title}
            >
              {body}
            </div>);
          })}
        </div>
      </div>
    </section>
  );
}


