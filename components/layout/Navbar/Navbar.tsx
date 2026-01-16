"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Menu, X, Phone } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import MegaMenu from "../MegaMenu";
import MobileMenu from "../MobileMenu/MobileMenu";
import styles from "./Navbar.module.css";
import { usePathname } from "next/navigation";
import gsap from "gsap";
import PhonePopup from "@/components/phonePopup/PhonePopup";
import NavbarEbook from "@/components/ebook/Navbar/Navbar";
import { getAttributionData } from "@/lib/attribution";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about-us" },
  {
    label: "Services",
    href: "#",
    children: [
      { label: "Creative Solutions", href: "/services/creative-solutions-dubai" },
      { label: "Performance Marketing", href: "/services/performance-marketing-agency" },
      { label: "Search Engine Optimisation (SEO)", href: "/services/seo-agency-dubai" },
      { label: "SMS & WhatsApp Solutions", href: "/services/sms-and-whatsapp-solutions-dubai" },
      { label: "Social Media Marketing", href: "/services/social-media-marketing-dubai" },
      { label: "Website Development", href: "/services/website-development-company-dubai" },
      { label: "Mobile App Development", href: "/services/custom-app-development-dubai" },
    ],
  },
  { label: "Case Studies", href: "/case-studies" },
  { label: "Testimonials", href: "/testimonial" },
  { label: "Blogs", href: "/blog" },
  { label: "Newsletter", href: "/newsletter" },
  { label: "Careers", href: "/career" },
  { label: "Contact", href: "/contact" },
];

export default function Navbar() {

  const [activeMenu, setActiveMenu] = useState<string | null>(null);
  const [isOpen, setIsOpen] = useState(false);
  const iconRef = useRef<HTMLSpanElement>(null);
  const megaMenuRef = useRef(null);
  const pathname = usePathname();

  useEffect(() => {
    getAttributionData();
  }, []);

  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (isOpen && megaMenuRef.current) {
      gsap.fromTo(
        megaMenuRef.current,
        {
          opacity: 0,
          scale: 0.98,
          clipPath: "inset(0% 0% 100% 0%)", // hide from bottom
        },
        {
          opacity: 1,
          scale: 1,
          clipPath: "inset(0% 0% 0% 0%)",
          duration: 0.6,
          ease: "power3.out",
        }
      );
    }
  }, [isOpen]);

  useEffect(() => {
    if (!iconRef.current) return;

    gsap.fromTo(
      iconRef.current,
      { opacity: 0, scale: 0.8 },
      { opacity: 1, scale: 1, duration: 1, ease: "power2.out" }
    );
  }, [isOpen]);

  const hideNavbarRoutes = ["/ebooks/dubai-business-growth"];

  const shouldShowNavbar = !hideNavbarRoutes.includes(pathname);

  const handleClose = useCallback(() => {
    setIsOpen(false);
  }, []);

  if (!shouldShowNavbar) return (<>
    <NavbarEbook />
  </>);


  return (
    <header className="sticky top-0 z-50 bg-[#0B0B17] text-white shadow-md">
      <div className="xl:max-w-6xl 2xl:max-w-7xl mx-auto flex items-center justify-between px-4 py-4  lg:px-0">
        {/* Logo */}
        <Link href="/">
          <Image
            src="/images/logo/png/wisoft-white-logo.png"
            alt="Wisoft Logo"
            width={100}
            height={40}
            priority
          />
        </Link>

        {/* Desktop Nav */}
        <nav className={`${styles.desktop_wrapper} hidden lg:flex justify-center items-center space-x-10 text-sm h-[55px] `}>
          {navLinks.map((link) => {
            const hasChildren = !!link.children;

            const isActive = () => {
              if (link.label === "Services") {
                return pathname.startsWith("/services");
              }
              return pathname === link.href || pathname.startsWith(link.href + "/");
            };

            return (
              <div
                key={link.label}
                className={`${styles.desktop_nav_item} ${link.href === "/career" || link.href === "/newsletter" ? "xl:hidden md:hidden block": ""}  relative group h-full w-full flex items-center justify-center `}
                onMouseEnter={() => hasChildren && setActiveMenu(link.label)}
                onMouseLeave={() => hasChildren && setActiveMenu(null)}
              >
                {/* Parent Link */}
                <Link
                  href={link.href === "#" ? "#" : link.href}
                  className={`custom-hover transition text-nowrap ${isActive() ? 'text-[#00A2E9] ' : ''}`}
                >
                  {link.label}
                </Link>

                {/* Dropdown */}
                {hasChildren && (
                  <div className={`${styles.child_menu} absolute left-0 top-[40px] pt-5 pb-3  bg-black  text-white shadow-lg min-w-[200px] z-50`}>
                    {link.children.map((child) => {
                      const isChildActive = pathname === child.href;

                      return (
                        <Link
                          key={child.href}
                          href={child.href}
                          className={`block px-4 py-2 text-nowrap transition ${isChildActive ? "text-[#00A2E9] " : "hover:text-[#00A2E9]"
                            }`}
                        >
                          {child.label}
                        </Link>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })}
        </nav>



        {/* Right Section: Phone + Menu */}
        <div className="flex items-center space-x-6">
          {/* Phone Icon - Always visible */}


          <PhonePopup />

          {/* Menu Label + Icon - Always visible */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="flex items-center space-x-1 text-sm cursor-pointer"
            aria-label="Toggle menu"
          >
            <span>Menu</span>
            <span ref={iconRef}>
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </span>
          </button>
        </div>
      </div>

      {/* Mega Menu (Tablet & Desktop only) */}
      {isOpen && (
        <div ref={megaMenuRef} className={`${styles.mega_menu_wrapper}   `}>
          <MegaMenu handleClose={handleClose} />
        </div>
      )}

      {/* Mobile Nav (still collapsible on small screens only) */}
      {isOpen && (
        <div className={`${styles.mobile_menu_wrapper}`}>
          <MobileMenu
            isOpen={isOpen}
            navLinks={navLinks}
            onClose={handleClose}
          />
        </div>
      )}
    </header>
  );
}
