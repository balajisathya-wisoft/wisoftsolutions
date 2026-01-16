"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import style from "./JobListingCard.module.css";
import JobCard from "../../JobCard/JobCard";
import DepartmentFilter from "../../DepartmentFilter/DepartmentFilter";
import { getJobsByDepartmentBundle } from "@/lib/api/career";



interface JobListingCardProps {
  JobsAndDepartments: any;
}


const jobs = [
  {
    id: 1,
    title: "Frontend Developer",
    department: "Development",
    description:
      "If you join Wisoft Solutions, you can expect a fast-paced, growing digital agency environment where you’ll get exposure to broad marketing work, be part of a team that values innovation and data, and have good opportunities.",
    location: "Dubai",
    closingDate: "08/11/2025",
    href: "/careers/frontend-developer",
  },
  {
    id: 2,
    title: "SEO Specialist",
    department: "SEO",
    description:
      "Join our SEO team to drive organic visibility, keyword strategies, and analytics insights that help clients achieve top search rankings.",
    location: "Dubai",
    closingDate: "09/15/2025",
    href: "/careers/seo-specialist",
  },
];

const JobListingCard: React.FC<JobListingCardProps> = ({
  JobsAndDepartments
}) => {


  const [Jobs, setJobs] = useState(JobsAndDepartments.jobs_data);
  const [selectedDept, setSelectedDept] = useState("");

  useEffect(() => {


    if (selectedDept === "") {
      setJobs(JobsAndDepartments.jobs_data);
      return;
    }

    async function fetchData() {
      const data = await getJobsByDepartmentBundle(selectedDept);

      setJobs(data.JobsByDepartment)
    }
    fetchData();


  }, [selectedDept]);




  const departments = Array.from(
    new Set(
      JobsAndDepartments.categories.data
        .filter((j: any) => j.attributes.Departments?.data?.length > 0)
        .map((j: any) => j.attributes.Name)
    )
  );


  const filteredJobs =
    selectedDept === ""
      ? jobs
      : jobs.filter((job) => job.department === selectedDept);


  return (
    <>
      <div className="xl:max-w-6xl 2xl:max-w-7xl mx-auto py-10 md:py-10 lg:py-30 space-y-8 px-4 md:px-4 xl:px-0">
        {Jobs.length > 0 && (
          <div className="filter-wrapper">
            <DepartmentFilter
              departments={departments}
              selected={selectedDept}
              onChange={setSelectedDept}
            />
          </div>
        )}
        <div className="flex flex-col gap-5 justify-center ">
          {Jobs.length == 0 && (
            <p className="text-gray-400 text-center">We currently do not have any open positions.</p>
          )}
          {Jobs.map((job: any) => (
            <JobCard
              key={job.id}
              title={job.attributes.title}
              description={job.attributes.shortDescription}
              location={job.attributes.Location}
              closingDate={job.attributes.ExpireDate}
              href={`/career/${job.attributes.slug}`}
            />
          ))}
        </div>
      </div>
    </>
  );
};

export default JobListingCard;
