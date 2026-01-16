'use client';

import Link from "next/link";
import { useState, useRef, useEffect } from 'react';
import style from "./LocationsSection.module.css"
import Image from "next/image";
import GoogleMap from "@/components/GoogleMap/GoogleMap";

interface OfficeLocation {
    id: number;
    title: string;
    address: string;
    phone: string;
    mapLink: string;
    target: 'uae' | 'ksa' | 'india' | 'usa';
}

interface LocationsSectionProps {
    locations: OfficeLocation[];
    imageUrl: string;
}

const LocationsSection: React.FC<LocationsSectionProps> = ({ locations, imageUrl }) => {

    const [focus, setFocus] = useState<string>('');

    function slugify(text: string): string {
        return text
            .toLowerCase()
            .trim()
            .replace(/[\s\W-]+/g, '_')
            .replace(/^-+|-+$/g, '');
    }


    return (
        <section className={`${style.wrapper} text-white  py-12 md:py-15 lg:pt-10 lg:py-25`}>
            <div className="xl:max-w-6xl 2xl:max-w-7xl mx-auto grid  grid-rows-1  md:grid-rows-2 xl:grid-rows-1 xl:grid-cols-2 gap-10 items-center px-4">
                <div className="space-y-6">
                    {locations.map((loc) => (
                        <div key={loc.id} className="bg-[#151A26] p-6  shadow-md flex flex-col md:flex-row lg:flex-row justify-between items-center gap-[30px] md:gap-[50px] lg:gap-[70px]">
                            <div className="content-wrapper w-[100%] md:w-[100%] lg:w-[70%] flex flex-col gap-[11px]">
                                <h3 className="text-lg font-semibold mb-2 ">{loc.title}</h3>

                                <p className={`text-sm mb-1 leading-relaxed  ${style.address_txt}`}> <a className="cursor-pointer" target="__blank__" href={loc.mapLink}>{loc.address}</a>  </p>
                               
                               <p className="text-sm mb-4"><Link href={`tel:${loc.phone}`}>{loc.phone}</Link></p>
                            </div>
                            <div className="btn-wrapper w-[100%] md:w-[100%] lg:w-[30%] text-start md:text-end lg:text-end ">

                                <button onClick={() => setFocus(slugify(loc.title))} className={`hidden md:hidden xl:inline-flex gap-2 bg-white text-[#0E1320] font-medium px-4 py-2 cursor-pointer rounded-md whitespace-nowrap ${style.mapBtn}`}>
                                    View On Map <img width={15} height={15} src={"/images/contact/marker.svg"} />
                                </button>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Right - Image */}
                <div className="h-full">

                    {/* <Image
                        src={imageUrl}
                         alt="Contact support team"
                        className="w-full h-full object-cover"
                        width={500}
                        height={600}
                    /> */}
                    <GoogleMap focus={focus} />
                </div>
            </div>
        </section>
    );
};

export default LocationsSection;
