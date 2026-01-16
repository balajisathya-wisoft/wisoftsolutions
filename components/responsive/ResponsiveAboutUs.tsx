"use client";

import { useEffect, useState } from "react";
import AboutUsSection from "@/components/sections/AboutUs/AboutUsSection";
import AboutUsMobile from "@/components/sections/AboutUsMobile/AboutUsMobile";

interface Props {
  AboutUs: any;
}

export default function ResponsiveAboutUs({ AboutUs }: Props) {
  const [mounted, setMounted] = useState(false);
  const [isDesktop, setIsDesktop] = useState(false);

  useEffect(() => {
    // Run only on client
    setMounted(true);
    const checkIsDesktop = () => setIsDesktop(window.innerWidth >= 1024);

    checkIsDesktop(); // Initial check
    window.addEventListener("resize", checkIsDesktop);

    return () => window.removeEventListener("resize", checkIsDesktop);
  }, []);

  if (!mounted) return null; // avoid mismatch by not rendering anything until after hydration

  return isDesktop ? (
    <AboutUsSection AboutUs={AboutUs} />
  ) : (
    <AboutUsMobile {...AboutUs} />
  );
}
