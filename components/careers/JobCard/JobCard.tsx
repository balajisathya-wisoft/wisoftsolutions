import React from "react";
import Link from "next/link";
import style from "./JobCard.module.css";
import { CtaButton } from "@/components/ui/CTAButton/CtaButton";

interface JobCardProps {
    title: string;
    description: string;
    location: string;
    closingDate: string;
    href: string;
}

const JobCard: React.FC<JobCardProps> = ({
    title,
    description,
    location,
    closingDate,
    href,
}) => {
    return (
        <div className="bg-[#141422] text-white p-6 md:p-8 rounded-md shadow-sm  flex flex-col  justify-between items-start md:items-center gap-6 w-full ">
            {/* Left Section */}
            <div className="w-full">
                <h3 className="text-xl md:text-2xl font-semibold mb-2">{title}</h3>
                <p className="text-gray-300 text-sm md:text-base leading-relaxed mb-4">
                    {description}
                </p>


            </div>

            {/* Right Section */}
            <div className="flex flex-col-reverse md:flex-row justify-between items-start gap-6  text-xs md:text-sm text-gray-400 md:text-right w-full md:w-full">
                <CtaButton text={"View Details"} href={href} className="cta-button" />

                <div className="info flex flex-row gap-6">
                    <p>
                        Location | <span className="text-white font-medium">{location}</span>
                    </p>
                    <p>
                        Closing Date |{" "}
                        <span className="text-white font-medium">{closingDate}</span>
                    </p>
                </div>
            </div>
        </div>
    );
};

export default JobCard;
