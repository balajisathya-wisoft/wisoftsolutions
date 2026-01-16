"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import style from "./footer.module.css";
import NewsletterSubscribe from "@/components/forms/Newsletter/Newsletter";
import { usePathname } from "next/navigation";
import FooterEbook from "@/components/ebook/FooterEbook/Footer";

export default function Footer() {
  const [loading, setLoading] = useState(false);
   const pathname = usePathname();

  const hideNavbarRoutes = ["/ebooks/dubai-business-growth"];
  
    const shouldShowNavbar = !hideNavbarRoutes.includes(pathname);
  
    if (!shouldShowNavbar) return (<>
      <FooterEbook />
    </>);

  

  return (
    <footer className={`${style.wrapper} text-white px-6 py-6 lg:py-10`}>
      <div className="xl:max-w-6xl 2xl:max-w-7xl mx-auto grid grid-cols-1 gap-12 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <div className="space-y-6 flex flex-col justify-between h-full">
            <div className="logo-wrapper">
              <Image
                src="/images/logo/png/wisoft-white-logo.png"
                alt="Wisoft Solutions"
                width={132}
                height={40}
                priority
              />
            </div>
            <div className="brand_words">
              <p className="text-sm leading-6 text-zinc-300 max-w-prose">
                Wisoft Solutions is a leading digital transformation agency empowering businesses
                with innovative marketing and technology solutions across various industries.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-4 ">
              <Image
                src="/images/footer/google-part.webp"
                alt="Google Partner"
                width={140}
                height={40}
                className="rounded-md bg-white/5  ring-zinc-700 "
              />
              <Image
                src="/images/footer/meta-buiness-partner.webp"
                alt="Meta Business Partner"
                width={140}
                height={40}
                className="rounded-md bg-white/5  ring-zinc-700"
              />
              <Image
                src="/images/footer/3-item.webp"
                alt="Trustpilot 4.9/5"
                width={140}
                height={40}
                className="rounded-md bg-white/5  ring-zinc-700"
              />
              <Image
                src="/images/footer/4-item.webp"
                alt="SSL Secured"
                width={140}
                height={40}
                className="rounded-md bg-white/5  ring-zinc-700"
              />
            </div>
          </div>
        </div>


        <div className="lg:col-span-3">
          <h4 className="text-base font-semibold mb-4">Digital Marketing Services</h4>
          <ul className="space-y-2 text-sm text-zinc-300">
            <li>
              <Link href="/services/creative-solutions-dubai" className="hover:text-white transition">
                Creative Solutions
              </Link>
            </li>
            <li>
              <Link href="/services/performance-marketing-agency" className="hover:text-white transition">
                Performance Marketing
              </Link>
            </li>
            <li>
              <Link href="/services/seo-agency-dubai" className="hover:text-white transition">
                Search Engine Optimization (SEO)
              </Link>
            </li>
            <li>
              <Link href="/services/sms-and-whatsapp-solutions-dubai" className="hover:text-white transition">
                SMS and Whatsapp Solutions
              </Link>
            </li>
            <li>
              <Link href="/services/social-media-marketing-dubai" className="hover:text-white transition">
               Social Media Marketing
              </Link>
            </li>
            <li>
              <Link href="/services/website-development-company-dubai" className="hover:text-white transition">
                Website Development
              </Link>
            </li>
             <li>
              <Link href="/services/custom-app-development-dubai" className="hover:text-white transition">
                Mobile App Development
              </Link>
            </li>
          </ul>
        </div>

        <div className="lg:col-span-3">
          <h4 className="text-base font-semibold mb-4">Contact Us</h4>
          <address className="not-italic text-sm text-zinc-300 leading-6">
            P.O. Box: 237159, Office M-38, Curve Building, Sheikh Zayed Road, Dubai, UAE
            <Link href="tel:+97143210710" className="hover:text-white pl-1">
              +971 4 321 0710
            </Link>
          </address>

          <div className="mt-6">
            <p className="text-sm">
              Subscribe To Our <span className="bold">Newsletter</span>
            </p>
            
            <NewsletterSubscribe />
          </div>
        </div>
      </div>

    
      <div className="xl:max-w-6xl 2xl:max-w-7xl mx-auto">
        <hr className="my-8 border-zinc-800" />
      </div>


      <div className="xl:max-w-6xl 2xl:max-w-7xl mx-auto flex flex-col gap-4 md:gap-8 xl:flex-row xl:items-center xl:justify-between">
        <div className="flex flex-col md:flex-row md:items-center md:justify-center lg:justify-start gap-3 md:gap-5 text-sm">
          <span className="text-zinc-300">
            © {new Date().getFullYear()} Wisoft Solutions. All rights reserved.
          </span>

          <span className="hidden md:inline text-zinc-600">|</span>

          <div className="flex items-center gap-4">
            <Link href="/privacy-policy" className="hover:underline">
              Privacy Policy
            </Link>
            <span className="text-zinc-600">|</span>
            <Link href="/terms-and-conditions" className="hover:underline">
              Terms and Conditions
            </Link>
          </div>
        </div>

        <div className="flex items-center gap-4 md:justify-center lg:justify-start">
          <Link
            href="https://twitter.com/Wisoftsolutions"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="X"
            className={style.social}
          >
            <Image src="/images/social-media/1.svg" alt="X" width={22} height={22} />
          </Link>
          <Link
            href="https://www.instagram.com/wisoftsolutions/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram"
            className={style.social}
          >
            <Image src="/images/social-media/2.svg" alt="Instagram" width={22} height={22} />
          </Link>
          <Link
            href="https://www.tiktok.com/@wisoft_solutions.ae"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="TikTok"
            className={style.social}
          >
            <Image src="/images/social-media/3.svg" alt="TikTok" width={22} height={22} />
          </Link>
          <Link
            href="https://ae.linkedin.com/company/wisoftsolutions"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className={style.social}
          >
            <Image src="/images/social-media/likedin.svg" alt="LinkedIn" width={22} height={22} />
          </Link>
          <Link
            href="https://www.youtube.com/channel/UCHc4sypQWl2HQx5jHm9GjHg"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="YouTube"
            className={style.social}
          >
            <Image src="/images/social-media/youtube.svg" alt="YouTube" width={22} height={22} />
          </Link>
          <Link
            href="https://www.facebook.com/wisoftsolutions/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Facebook"
            className={style.social}
          >
            <Image src="/images/social-media/facebook.svg" alt="Facebook" width={22} height={22} />
          </Link>
        </div>
      </div>
    </footer>
  );
}
