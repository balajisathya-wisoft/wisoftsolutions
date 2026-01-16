"use client";

import Image from "next/image";

import style from "./footer.module.css";
import Link from "next/link";

export default function Footer() {
    return (
        <footer className={`${style.wrapper} text-white px-6 py-10 pt-20 `}>
            <div className="xl:max-w-6xl 2xl:max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-4 gap-8">
                {/* Left 3/4 columns */}
                <div className="lg:col-span-3 space-y-15">
                    {/* Logo + Email */}
                    <div className="space-y-4">
                        <Image
                            src="/images/logo/png/wisoft-white-logo.png"
                            alt="Wisoft Logo"
                            width={120}
                            height={40}
                        />
                        <a
                            href="mailto:contact@wisoftsolutions.com"
                            className="text-sm no-underline"
                        >
                            contact@wisoftsolutions.com
                        </a>
                    </div>

                    {/* Address Columns */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 text-sm">

                        <div className={style.address}>
                            <h4 className="font-semibold mb-2 ">India</h4>
                            <p>
                                Office - 001, Ground Floor, Workafella, No 77/A,Industrial Layout Koramangala Bengaluru, Karnataka 560095
                            </p>
                            <p className="mt-1">
                                <a href="tel:+97143210710" className="no-underline">
                                    +971 4 3210710
                                </a>
                            </p>
                        </div>


                        <div className={style.address}>
                            <h4 className="font-semibold mb-2">United Arab Emirates</h4>
                            <p>
                                P.O. Box: 237159, Office M-38,<br />
                                Curve Building, Sheikh Zayed Road, Dubai, UAE
                            </p>
                            <p className="mt-1">
                                <Link href="tel:+97143210710" className="no-underline">
                                    +971 4 321 0710
                                </Link>
                            </p>
                        </div>

                        <div className={style.address}>
                            <h4 className="font-semibold mb-2">Saudi Arabia</h4>
                            <p>Office-163, Al–Wurud,<br />Riyadh, KSA</p>
                            <p className="mt-1">
                                <a href="tel:+966508376256" className="no-underline">
                                    +966 50 8376256
                                </a>
                            </p>
                        </div>

                        <div className={style.address}>
                            <h4 className="font-semibold mb-2">USA</h4>
                            <p>101 S Garland Avenue<br />Ste108 Orlando, USA</p>
                            <p className="mt-1">
                                <a href="tel:+14075500301" className="no-underline">
                                    +1.407.550.0301 x701
                                </a>
                            </p>
                        </div>


                    </div>
                </div>

                {/* Right 1/4 column – Looking For */}
                <div className={style.services_wrapper}>

                    <div className={style.services_menu}>
                        <h4 className="font-semibold mb-4">Looking For</h4>
                        <ul className="space-y-2 text-sm text-zinc-300">
                            <li>
                                <Link href="/services/performance-marketing-agency" className="hover:text-white transition">
                                    Performance Marketing
                                </Link>
                            </li>
                            <li>
                                <Link href="/services/social-media-marketing-dubai" className="hover:text-white transition">
                                    Social Media Marketing
                                </Link>
                            </li>
                            <li>
                                <Link href="/services/creative-solutions-dubai" className="hover:text-white transition">
                                    Creative Solutions
                                </Link>
                            </li>

                            <li>
                                <Link href="/services/seo-agency-dubai" className="hover:text-white transition">
                                   Search Engine Optimisation (SEO)
                                </Link>
                            </li>

                            
                            <li>
                                <Link href="/services/sms-and-whatsapp-solutions-dubai" className="hover:text-white transition">
                                    SMS & WhatsApp Solutions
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


                </div>
            </div>

            {/* Footer Bottom */}
            <div className="xl:max-w-6xl 2xl:max-w-7xl mx-auto border-t border-zinc-800 mt-10 pt-6 flex flex-col md:flex-col xl:flex-row  justify-between items-center gap-4 md:gap-6">
                {/* Left Group: copyright + legal */}
                <div className="flex flex-col md:flex-row items-center space-y-2 md:space-y-0 md:space-x-6 text-xs text-white">
                    <div className="text-center text-sm text-white  ">
                        &copy; {new Date().getFullYear()} Wisoft Solutions. All rights reserved.
                    </div>
                    <div className="flex space-x-4 text-white">
                        <span className="hidden md:inline">|</span>
                        <Link href="/privacy-policy" className="hover:underline text-sm">Privacy Policy</Link>
                        <span>|</span>
                        <Link href="/terms-and-conditions" className="hover:underline text-sm">Terms and Conditions </Link>

                    </div>
                </div>

                {/* Right Group: Social Icons */}
                <div className="flex space-x-4">
                    <Link href="https://twitter.com/Wisoftsolutions" target="_blank" rel="noopener noreferrer" aria-label="X">
                        <Image src="/images/social-media/1.svg" alt="X" width={24} height={24} />
                    </Link>
                    <Link href="https://www.instagram.com/wisoftsolutions/" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
                        <Image src="/images/social-media/2.svg" alt="Instagram" width={24} height={24} />
                    </Link>
                    <Link href="https://www.tiktok.com/@wisoft_solutions.ae" target="_blank" rel="noopener noreferrer" aria-label="TikTok">
                        <Image src="/images/social-media/3.svg" alt="TikTok" width={24} height={24} />
                    </Link>
                    <Link href="https://ae.linkedin.com/company/wisoftsolutions" target="_blank" rel="noopener noreferrer" aria-label="Discord">
                        <Image src="/images/social-media/likedin.svg" alt="Linkedin" width={24} height={24} />
                    </Link>
                    <Link href="https://www.youtube.com/channel/UCHc4sypQWl2HQx5jHm9GjHg" target="_blank" rel="noopener noreferrer" aria-label="Discord">
                        <Image src="/images/social-media/youtube.svg" alt="Youtube" width={24} height={24} />
                    </Link>
                    <Link href="https://www.facebook.com/wisoftsolutions/" target="_blank" rel="noopener noreferrer" aria-label="Discord">
                        <Image src="/images/social-media/facebook.svg" alt="Youtube" width={24} height={24} />
                    </Link>


                </div>
            </div>

        </footer>
    );
}
