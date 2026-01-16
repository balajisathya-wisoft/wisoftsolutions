// components/TopLoader.tsx
"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import gsap from "gsap";

export default function TopLoader() {
  const pathname = usePathname();
  const loaderRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!loaderRef.current) return;

    const tl = gsap.timeline();

    // Reset
    gsap.set(loaderRef.current, { width: "0%", opacity: 1 });

    // Simulate load progress
    tl.to(loaderRef.current, {
      width: "80%",
      duration: 0.8,
      ease: "power2.out",
    });

    // Finish after delay
    tl.to(loaderRef.current, {
      width: "100%",
      duration: 0.3,
      ease: "power1.out",
    });

    // Fade out
    tl.to(loaderRef.current, {
      opacity: 0,
      duration: 0.3,
      delay: 0.2,
      onComplete: () => {
        gsap.set(loaderRef.current, { width: "0%" });
      },
    });

    return () => {
      tl.kill();
    };
  }, [pathname]);

  return (
    <div
      ref={loaderRef}
      className="fixed top-0 left-0 h-[3px] bg-blue-500 z-[9999] hidden md:block"
    />
  );
}
