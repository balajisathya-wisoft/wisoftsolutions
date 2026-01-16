"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import { CtaButton } from "@/components/ui/CTAButton/CtaButton";
import styles from "./NotFoundPage.module.css";
import gsap from "gsap";

export const NotFoundPage = () => {
    const imageRef = useRef(null);
    const buttonRef = useRef(null);
    useEffect(() => {
        gsap.fromTo(
            imageRef.current,
            { opacity: 0, scale: 0.8, y: -50 },
            {
                opacity: 1,
                scale: 1,
                y: 0,
                duration: 1.5,
                ease: "power3.out",
            }
        );

        gsap.fromTo(
            buttonRef.current,
            { opacity: 0, y: 30 },
            {
                opacity: 1,
                y: 0,
                duration: 1.2,
                ease: "power2.out",
                delay: 0.5,
            }
        );
    }, []);

    return (
        <div className="mx-auto grid min-h-screen w-full place-content-center px-10 text-center gap-10 overflow-hidden relative">
            <div className={styles.ballGlow}></div>
            <div className="mr-7 w-auto py-2 text-xl font-black md:py-4">
                <div ref={imageRef}>
                    <Image
                        src="/images/404/404.webp"
                        alt="404"
                        width={621}
                        height={500}
                        className={`w-full h-auto object-cover ${styles.notFoundImage}`}
                    />
                </div>
            </div>
            <div ref={buttonRef} className="mx-auto mt-8 w-full max-w-lg md:mt-0 mb-5">
                <CtaButton
                    text="Return To Homepage"
                    href="/"
                    className="cta-button "
                />
            </div>
        </div>
    );
};
