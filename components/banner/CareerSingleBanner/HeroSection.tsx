"use client";

import JobApplication from "@/components/popups/JobApplication/JobApplication";
import style from "./heroSection.module.css"; // Assuming you have a CSS module for styles
import { CtaButton } from "@/components/ui/CTAButton/CtaButton";
import { useState } from "react";
interface HeroSectionProps {
  data: any
}

export default function HeroSection({ data }: HeroSectionProps) {

  const [open, setOpen] = useState<boolean>(false);

  const { title, Location, slug, Date, JobType, RequiredExperince, WorkingHours, WorkingDays, NumberOfOpenings, JobDescription, createdAt, updatedAt, publishedAt } = data?.career_single_page_data?.attributes;


  const openform = (status: boolean) => {
    setOpen(false)
  }

  return (
    <>
      <section className={`relative overflow-hidden text-white  py-20 md:pt-15 md:pb-20 lg:pt-5 lg:pb-25   ${style.blog_wrapper}`}>

        <div className={style.ballGlow}></div>

        <div className="max-w-7xl  mx-auto flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6 py-10 lg:py-25  lg:pt-20 px-4">
          {/* Left side */}
          <div className="">
            <h1 className={`${style.banner_main_text}  font-bold mb-6 md:mb-6 lg:mb-6 max-w-2xl`}>{title}</h1>

            <div className="flex flex-wrap gap-10 mb-4">
              <div className="location">
                <p>Location:</p>
                <p className="font-bold">{Location}</p>
              </div>
              <div className="date">
                <p >Date:</p>
                <p className="font-bold">{Date}</p>
              </div>
              <div className="job-type">
                <p>Job Type:</p>
                <p className="font-bold">{JobType}</p>
              </div>
            </div>

          </div>

          <div className={`${style.company_info} px-10 py-10 flex flex-col gap-6  bg-opacity-10 rounded-lg`}>
            <div className="item">
              <p>Experince</p>
              <p><strong>{RequiredExperince}</strong></p>
            </div>
             <div className="item">
              <p>Working Hours</p>
              <p><strong>{WorkingHours}</strong></p>
            </div>
             <div className="item">
              <p>Working Days</p>
              <p><strong>{WorkingDays}</strong></p>
            </div>
             <div className="item">
              <p>Vacancy</p>
              <p><strong>No of Vacancies: {NumberOfOpenings}</strong></p>
            </div>
          </div>

         

        </div>

        <div className="xl:max-w-6xl 2xl:max-w-7xl mx-auto space-y-8  px-4">
          <div className="grid giid-cols-1 gap-8 md:grid-cols-3 lg:grid-cols-3 mb-8 text-center">
            <div
              className={`${style.blog_content} text-gray-300 text-left leading-relaxed xl:max-w-6xl 2xl:max-w-7xl mx-auto col-span-3`}
              dangerouslySetInnerHTML={{ __html: JobDescription }}
            ></div>
          </div>
           <div className="" onClick={() => setOpen(true)}>
            <CtaButton text={"Apply Now"} href={"#"} className="cta-button animate-fade-in-up" />
          </div>


        </div>

      </section>

      <JobApplication open={open} position={title} onOpenChange={openform} /></>
  );
}
