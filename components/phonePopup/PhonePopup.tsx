"use client";

import { useState, useEffect, useRef } from "react";
import gsap from "gsap";

export default function PhonePopover() {
    const [open, setOpen] = useState(false);
    const popoverRef = useRef<HTMLDivElement | null>(null);

    useEffect(() => {
        if (open && popoverRef.current) {
            gsap.fromTo(
                popoverRef.current,
                { opacity: 0, y: -10, scale: 0.95 },
                { opacity: 1, y: 0, scale: 1, duration: 0.3, ease: "power3.out" }
            );
        }
    }, [open]);

    const handleClick = (e: React.MouseEvent) => {
        const isMobile = window.innerWidth < 768;
        if (!isMobile) {
            e.preventDefault();
            setOpen((prev) => !prev);
        }
    };

    return (
        <div className="relative inline-block">
            {/* Trigger Anchor */}
            <a
                href="tel:+97143210710"
                aria-label="Call us"
                onClick={handleClick}
                className="p-2 block"
            >
                <img
                    src="/images/logo/phone-icon.svg"
                    alt="Phone number"
                    width={36}
                    height={36}
                />
            </a>

            {/* Popover */}
            {open && (
                <div
                    ref={popoverRef}
                    className="absolute right-0 mt-6 w-90  bg-white rounded-xl shadow-lg py-6 px-6 z-50"
                >
                    <button
                        onClick={() => setOpen(false)}
                        className="absolute top-2 right-2 text-gray-500 hover:text-black"
                    >
                        ✕
                    </button>

                    <h2 className="text-lg text-black font-semibold mb-2">Talk to a sales advisor</h2>
                    <p className="text-sm text-black mb-4">
                        We have a team of specialists available 24/7 to help you find the
                        best solution for your business.
                    </p>

                    <a
                        href="tel:+97143210710"
                        className="block text-blue-600 text-lg font-bold mb-3"
                    >
                        +971 4 321 0710
                    </a>

                    <div className="bg-[#008BCE] p-3 rounded-lg flex items-center justify-between cursor-pointer hover:[#008BCE]">
                        <a
                            href="/contact"
                            className="flex items-center justify-between cursor-pointer"
                        ><span className="text-sm">Request a call back</span>
                        </a>
                    </div>
                </div>
            )}
        </div>
    );
}
