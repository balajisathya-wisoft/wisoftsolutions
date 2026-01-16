"use client";

import Image from "next/image";
import style from "./footer.module.css";

export default function FooterEbook() {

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
          </div>
        </div>
      </div>
    </footer>
  );
}
