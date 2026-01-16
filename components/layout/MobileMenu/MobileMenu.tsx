"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import styles from "./MobileMenu.module.css";
import gsap from "gsap";
import { usePathname } from "next/navigation";

type NavLink = {
  label: string;
  href: string;
};

type Props = {
  isOpen: boolean;
  navLinks: NavLink[];
  onClose: () => void;
};

const servicesMenu = [
  {
    title: "Performance Marketing",
    link: "/services/performance-marketing-agency",
    children: [
      { label: "Lead Generation", href: "/services/lead-generation" },
      { label: "Content Marketing", href: "/services/content-marketing" },
      { label: "Marketing Automation", href: "/services/marketing-automation" },
      { label: "PPC Advertising", href: "/services/ppc-advertising" },
      { label: "Programmatic Ads", href: "/services/programmatic-ads" },
    ],
  },
  {
    title: "Social Media Marketing",
    link: "/services/social-media-marketing-dubai",
    children: [
      { label: "Local SEO", href: "/services/local-seo" },
      { label: "Content Optimization", href: "/services/content-optimization" },
      { label: "On-page Optimization", href: "/services/on-page-optimization" },
      { label: "Authority Link Building", href: "/services/authority-link-building" },
    ],
  },
  {
    title: "Creative Solutions",
    link: "/services/creative-solutions-dubai",
    children: [
      { label: "Logo Design", href: "/services/logo-design" },
      { label: "Graphic Design", href: "/services/graphic-design" },
      { label: "UI/UX", href: "/services/ui-ux" },
    ],
  },
  {
    title: "Search Engine Optimisation (SEO)",
    link: "/services/seo-agency-dubai",
    children: [
      { label: "Logo Design", href: "/services/logo-design" },
      { label: "Graphic Design", href: "/services/graphic-design" },
      { label: "UI/UX", href: "/services/ui-ux" },
    ],
  },
  {
    title: "SMS & WhatsApp Solutions",
    link: "/services/sms-and-whatsapp-solutions-dubai",
    children: [
      { label: "Logo Design", href: "/services/logo-design" },
      { label: "Graphic Design", href: "/services/graphic-design" },
      { label: "UI/UX", href: "/services/ui-ux" },
    ],
  },
  {
    title: "Website Development",
    link: "/services/website-development-company-dubai",
    children: [
      { label: "Logo Design", href: "/services/logo-design" },
      { label: "Graphic Design", href: "/services/graphic-design" },
      { label: "UI/UX", href: "/services/ui-ux" },
    ],
  },
  {
    title: "Mobile App Development",
    link: "/services/custom-app-development-dubai",
    children: [

    ],
  },
];


export default function MobileMenu({ isOpen, navLinks, onClose }: Props) {

  const [visible, setVisible] = useState(false);
  const [openMain, setOpenMain] = useState(false);
  const [openSubSection, setOpenSubSection] = useState<string | null>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const childRefs = useRef<Record<string, HTMLUListElement | null>>({});
  const pathname = usePathname();
  useEffect(() => {
    if (!menuRef.current) return;

    if (isOpen) {
      setVisible(true);

      gsap.fromTo(
        menuRef.current,
        { height: 0, opacity: 0 },
        {
          height: "100vh",
          opacity: 1,
          duration: 0.5,
          ease: "power2.out",
        }
      );
    } else {
      gsap.to(menuRef.current, {
        height: 0,
        opacity: 0,
        duration: 0.5,
        ease: "power2.in",
        onComplete: () => {
          setVisible(false);
        },
      });
    }
  }, [isOpen]);

  useEffect(() => {
    const el = childRefs.current[openSubSection ?? ""];

    if (el) {
      gsap.fromTo(
        el,
        { opacity: 0, y: -10 },
        {
          opacity: 1,
          y: 0,
          duration: 0.3,
          ease: "power2.out",
        }
      );
    }
  }, [openSubSection]);


  useEffect(() => {
    let timeout: NodeJS.Timeout;

    if (isOpen) {
      setVisible(true);

      timeout = setTimeout(() => setVisible(false), 300);
    }

    return () => clearTimeout(timeout);
  }, [isOpen]);

  const toggleMain = useCallback(() => {
    setOpenMain(prev => !prev);
  }, []);

  const toggleSub = useCallback((title: string) => {
    setOpenSubSection(prev => (prev === title ? null : title));
  }, []);

  if (!isOpen && !visible) return null;

  return (
    <div >
      <div
        ref={menuRef}
        className={`
        fixed inset-0 z-50 bg-[#0B0B17] text-white 
        transform transition-transform duration-300 ease-in-out
        ${isOpen ? "translate-y-0 opacity-100" : "-translate-y-full opacity-0 pointer-events-none"}
      `}
      >
        {/* Mobile Header with Logo + Close Button */}
        <div className="flex items-center justify-between p-4 border-b border-zinc-800">
          <Image src="/images/logo/png/wisoft-white-logo.png" alt="Logo" width={100} height={30} />
          <button onClick={onClose} aria-label="Close">
            <X className="text-white" />
          </button>
        </div>
        <div className={styles.menuItems_wrapper}>
          {/* Mobile Nav Links */}
          <div className="p-6 space-y-4">
            {navLinks.map((link) => {

              const isActive = pathname === link.href;

              if (link.label === "Services") {
                const isChildActive = pathname.indexOf("/service") !== -1;
                return (
                  <div key="services">
                    {/* Main toggle */}
                    <div
                      onClick={toggleMain}

                      className={`flex justify-between items-center text-lg font-medium cursor-pointer ${isChildActive ? "text-[#00A2E9] font-semibold" : "text-white hover:text-blue-400"}`}
                    >
                      <span>{link.label}</span>
                      <span>{openMain ? "−" : "+"}</span>
                    </div>

                    {/* Sub-sections toggle only if Services is open */}
                    {openMain && (
                      <div className={`${styles.accordion} ${openMain ? styles.open : ""} mt-4 space-y-6 ml-2`}>
                        {servicesMenu.map((section) => (
                          <div key={section.title}>
                            {/* Subsection title toggle */}
                            <div
                              onClick={() => toggleSub(section.title)}
                              className={` cursor-pointer flex justify-between items-center ${section.link == pathname ? "text-[#00A2E9] font-semibold" : "text-white hover:text-blue-400"}`}

                            >
                              <Link href={section.link}><span>{section.title}</span></Link>
                              {/* <span>{openSubSection === section.title ? "−" : "+"}</span> */}
                            </div>

                            {/* Subsection children */}
                            {/* {openSubSection === section.title && (
                            <ul ref={(el) => {
                              childRefs.current[section.title] = el;
                            }} className={`${styles.accordion} ${openSubSection === section.title ? styles.open : ""} ml-3 mt-2 space-y-2`}>
                              {section.children.map((child) => (
                                <li key={child.href}>
                                  <Link
                                    href={child.href}
                                    onClick={onClose}
                                    className="block text-white text-sm hover:underline"
                                  >
                                    {child.label}
                                  </Link>
                                </li>
                              ))}
                            </ul>
                          )} */}
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                );
              }

              // Default link
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`block text-lg font-medium ${isActive ? "text-[#00A2E9] font-semibold" : "hover:text-blue-400"}`}
                  onClick={onClose}
                >
                  {link.label}
                </Link>
              );
            })}


          </div>
          <div className=" p-6 space-y-4 grid">
            <div className="flex space-x-4 place-items-center justify-center">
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
        </div>
      </div>
    </div>
  );
}
