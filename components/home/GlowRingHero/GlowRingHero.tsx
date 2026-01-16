import Image from "next/image";
import RingImage from "@/public/ring-graphic.png"; // replace with your image
import style from "./glowRing.module.css"

export default function GlowRingHero() {
  return (
    <>
      {/* Glow Background */}
      <div className={`${style.wrapper}`}  >

        <div className={`${style.wrapper}  top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-[radial-gradient(circle,_rgba(0,212,255,0.3)_0%,_transparent_70%)] blur-3xl z-0 relative`} />

        {/* Main Ring Image */}
        <div className={`${style.glaw_ball} absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 inset-0 z-10 flex items-center justify-center`}>
          <Image
            src="/images/home/banner/banner_top_ball.webp"
            alt="Digital Glow Ring"
            fill
            className="object-contain"
            priority
          />
        </div>

        {/* Overlay Stats */}
        <div className="absolute z-20 inset-0 pointer-events-none">

          <div className="absolute top-16 left-20 px-4 py-1 bg-black/70 text-white text-sm rounded-lg border border-cyan-400">
            2.2B+ Organic Sessions
          </div>


          <div className="absolute top-16 right-20 px-4 py-1 bg-black/70 text-white text-sm rounded-lg border border-cyan-400">
            15M+ Leads Acquired
          </div>


          <div className="absolute bottom-16 left-28 px-4 py-1 bg-black/70 text-white text-sm rounded-lg border border-cyan-400">
            15M+ Leads Acquired
          </div>


          <div className="absolute bottom-16 right-28 px-4 py-1 bg-black/70 text-white text-sm rounded-lg border border-cyan-400">
            15M+ Leads Acquired
          </div>
        </div>
      </div>
    </>
  );
}
