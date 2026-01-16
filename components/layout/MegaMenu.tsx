"use client";

import { useEffect, useState } from "react";
import { MegaMenuComponents } from "./MegaMenuComponents";
import style from "./MegaMenu.module.css"
import { fetchTestimonials, Testimonial } from "@/lib/api/api";
import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import Link from "next/link";
import Image from "next/image";

const leftItems = Object.keys(MegaMenuComponents);



export default function MegaMenu({handleClose}: {handleClose: () => void}) {

  const [menuData, setMenuData] = useState(leftItems[0]);
  const activeRef = useRef(null);

  const [active, setActive] = useState(leftItems[0]);
  const ActiveComponent = MegaMenuComponents[active];

  useEffect(() => {
    async function fetchData() {
      const data = await fetchTestimonials();
      setMenuData(data);

    }
    fetchData();
  }, []);

  useLayoutEffect(() => {
    const el = activeRef.current;

    if (el) {
      gsap.fromTo(
        el,
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.6, ease: "power2.out" }
      );
    }
  }, [active]);


  return (
    <div className={`${style.wrapper} hidden md:flex w-full h-screen bg-[#0B0B17] text-white  space-x-10 `}>
      <div className="xl:max-w-6xl 2xl:max-w-7xl mx-auto grid grid-cols-4 gap-8 w-full lg:px-4">
        {/* Left Menu */}
        <div className="col-span-1  pr-6 space-y-4 px-0 py-10 text-lg">
          <div className="menu-items mb-15">
            {leftItems.map((item) => (
              <div
                key={item}
               
                className={` border-b-1 border-b-white-500 pb-5  xl:mb-2 2xl:mb-4 
                  }`}
              >
                
                <Link className={`cursor-pointer custom-hover ${active === item ? "text-blue-400" : "" }`}  onMouseEnter={() => setActive(item)} href="javascipt:void(0)">{item}</Link>
              </div>
            ))}
          </div>
          <div className="flex space-x-4 justify-between ">
            <Link href="https://twitter.com/Wisoftsolutions" target="_blank" rel="noopener noreferrer" aria-label="X">
              <Image src="/images/social-media/1.svg" alt="X" width={30} height={30} />
            </Link>
            <Link href="https://www.instagram.com/wisoftsolutions/" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
              <Image src="/images/social-media/2.svg" alt="Instagram" width={30} height={30} />
            </Link>
            <Link href="https://www.tiktok.com/@wisoft_solutions.ae" target="_blank" rel="noopener noreferrer" aria-label="TikTok">
              <Image src="/images/social-media/3.svg" alt="TikTok" width={30} height={30} />
            </Link>
            <Link href="https://ae.linkedin.com/company/wisoftsolutions" target="_blank" rel="noopener noreferrer" aria-label="Discord">
              <Image src="/images/social-media/likedin.svg" alt="Linkedin" width={30} height={30} />
            </Link>
            <Link href="https://www.youtube.com/channel/UCHc4sypQWl2HQx5jHm9GjHg" target="_blank" rel="noopener noreferrer" aria-label="Discord">
              <Image src="/images/social-media/youtube.svg" alt="Youtube" width={30} height={30} />
            </Link>
            <Link href="https://www.facebook.com/wisoftsolutions/" target="_blank" rel="noopener noreferrer" aria-label="Discord">
              <Image src="/images/social-media/facebook.svg" alt="Youtube" width={30} height={30} />
            </Link>
          </div>
        </div>

        {/* Right Content */}
        <div className={`${style.animatedComponentWrapper} col-span-3`} ref={activeRef}>
          <ActiveComponent menuData={menuData} setIsOpen={handleClose} />
        </div>
      </div>
    </div>
  );
}
