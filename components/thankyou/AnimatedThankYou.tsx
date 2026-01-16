// components/thankyou/AnimatedThankYou.tsx
"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { CtaButton } from "@/components/ui/CTAButton/CtaButton";
import styles from "./thankyou.module.css";

export const AnimatedThankYou: React.FC = () => {
  const headingRef = useRef(null);
  const buttonRef = useRef(null);

  useEffect(() => {
    gsap.fromTo(
      headingRef.current,
      { opacity: 0, y: -30 },
      { opacity: 1, y: 0, duration: 1.2, ease: "power2.out" }
    );

    gsap.fromTo(
      buttonRef.current,
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 1.2, ease: "power2.out", delay: 0.5 }
    );
  }, []);

  return (
    <div className="mx-auto grid min-h-screen w-full place-content-center px-10 text-center gap-5 md:gap-5 lg:gap-2 overflow-hidden relative">
      <div className={styles.ballGlow}></div>

      <h1 ref={headingRef} className={styles.main_text}>
        Thank You!
      </h1>

      <div ref={buttonRef} className="mx-auto w-full max-w-md">
        <CtaButton text="Go Back Home" href="/" className="cta-button" />
      </div>
    </div>
  );
};
