import { megaMenu } from "@/lib/utils/MegaMenuData";
import style from "./ServicesMenu.module.css"
import Link from "next/link";
import Image from "next/image";


export default function ServicesMenu() {
  const services = megaMenu["Services"]; // Use the structured data


  return (
    <>
      <div className={`${style.wrapper} `}>
        <div className={style.main_title}>
          <h2 className="mb-10">Services</h2>
        </div>
        <div className={`${style.scroll_custom} grid grid-cols-3 gap-5 text-sm w-full `} onWheel={(e) => e.stopPropagation()}>
          {services.map((section) => (
            <Link href={section.link} key={section.title}>
              <div className={style.menu_item} >
                <div className={style.image_wrapper}>
                  <Image
                    src={section.image}
                    alt="About Wisoft Office"
                    width={500}
                    height={300}
                    className={`${style.menu_item_featured_image} object-cover`}
                  />
                </div>
                <div key={section.title} className="w-full">
                  <h4 className={`${style.menu_item_title} font-semibold mb-2 text-white`}> {section.title}</h4>
                </div>
              </div>
            </Link>
          ))}
         
        </div>
      </div >

    </>
  );
}
