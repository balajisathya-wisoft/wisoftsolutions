import Image from "next/image";
import style from "./AboutUsMenu.module.css"
import { CtaButton } from "@/components/ui/CTAButton/CtaButton";

interface AboutUsMenuProps {
  menuData: any;
  setIsOpen:  () => void;
}

export default function AboutUsMenu({ menuData, setIsOpen }: AboutUsMenuProps) {
  return (
    <div className={`${style.wrapper} space-y-6`}>
      <h2 className={`${style.main_title} text-2xl font-bold text-white xl:mb-2 2xl:mb-10`} >About Us</h2>
       
      <div className="w-full  relative rounded-lg overflow-hidden">
        <Image
          src="/images/menu/about-us/featured.webp"
          
          alt="About Wisoft Office"
           priority
           quality={40} 
          width={500}
          height={300}
          className={`${style.about_featured_image} object-cover`}
        />
      </div>

      <div className="space-y-3 ">
        <h3 className={`${style.sub_main_title}   text-white mb-6`}>Your Digital Future Begins Here</h3>
        <div className={`${style.scroll_custom} content_wrapper  `} onWheel={(e) => e.stopPropagation()}>
          <p className={` ${style.description} text-white text-sm leading-relaxed pb-2`}>
            Wisoft Solutions is a leading digital marketing company serving businesses across the UAE, Middle East, and North Africa. With a passion for truth and a commitment to delivering exceptional results, we have established ourselves as the most trusted digital marketing agency in Dubai since our inception in 2010.
          </p>
          <p className={`${style.description} text-white text-sm leading-relaxed pb-2`}>
            Our team of researchers, strategists, designers, developers, and project managers work together with streamlined processes to overcome organizational challenges and transform research into innovative solutions. Contact us today to discover how we can drive your digital marketing success.
          </p>
        </div>
        <CtaButton onClick={() => { setIsOpen() }} text={"About Us"} href={"/about-us"} className="cta-button mt-3" />
      </div>
    </div >
  );
}
