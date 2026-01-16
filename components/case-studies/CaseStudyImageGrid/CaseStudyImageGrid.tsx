'use client';
import Image from "next/image";
import styles from "./CaseStudyImageGrid.module.css";
import { useState } from "react";
import GalleryPopup from "@/components/popups/GalleryModal/GalleryModal";

interface Props {
  images: {
    src: string;
    alt: string;
    title: string;
  }[];
}

export default function CaseStudyImageGrid({ images }: Props) {

  const [modalImages, setModalImages] = useState<any | null>(null);
  const [open, setOpen] = useState(false);


  return (
    <>
      <section className={`${styles.wrapper} w-full py-2 md:py-8 xl:py-20`}>
        <div className="xl:max-w-6xl 2xl:max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-6 grid-rows-3 gap-2 md:gap-5 xl:gap-5 ">

            {/* 1 */}
            {images?.length >= 1 &&(
              <div className="col-span-3 row-span-3 cursor-pointer max-h-[25rem]"
                onClick={(e) => {
                  setOpen(true);
                }}>
                <Image
                  src={images[0]?.src}
                  alt={images[0]?.alt}
                  width={900}
                  height={600}
                  className="w-full h-full object-cover rounded-xl"
                />
              </div>
            )}



            {/* 2 */}
            {images?.length >= 2 &&(
            <div className="col-span-3 row-span-3 col-start-4 cursor-pointer max-h-[25rem]"
              onClick={(e) => {
                setOpen(true);
              }}>
              <Image
                src={images[1]?.src}
                alt={images[1]?.alt}
                width={900}
                height={600}
                className="w-full h-full object-cover rounded-xl"
              />
            </div>
            )}

            {/* 3 */}
            {images?.length >= 3 &&(
            <div className="col-span-2 row-span-3 row-start-4 cursor-pointer max-h-[25rem]"
              onClick={(e) => {
                setOpen(true);
              }}>
              <Image
                src={images[2]?.src}
                alt={images[2]?.alt}
                width={900}
                height={600}
                className="w-full h-full object-cover rounded-xl"
              />
            </div>
            )}

            {/* 4 */}
            {images?.length >= 4 &&(
            <div className="col-span-2 row-span-3 col-start-3 row-start-4 cursor-pointer max-h-[25rem]"
              onClick={(e) => {
                setOpen(true);
              }}>
              <Image
                src={images[3]?.src}
                alt={images[3]?.alt}
                width={900}
                height={600}
                className="w-full h-full object-cover rounded-xl"
              />
            </div>
            )}

            {/* 5 */}
            {images?.length >= 5 &&(
            <div className="col-span-2 row-span-3 col-start-5 row-start-4 cursor-pointer max-h-[25rem]"
              onClick={(e) => {
                setOpen(true);
              }}>
              <Image
                src={images[4]?.src}
                alt={images[4]?.alt}
                width={900}
                height={600}
                className="w-full h-full object-cover rounded-xl"
              />
            </div>
            )}

          </div>
        </div>
      </section>
      {images && (
        <GalleryPopup open={open} setOpen={setOpen} slides={images} />
      )}
    </>
  );
}
