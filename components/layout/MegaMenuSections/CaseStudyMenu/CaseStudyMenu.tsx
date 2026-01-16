'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import style from "./CaseStudyMenu.module.css";
import GalleryPopup from '@/components/popups/GalleryModal/GalleryModal';
import { API_BASE_URL, STRAPI_API_TOKEN } from '@/lib/config';

export interface CaseStudy {
  id: number;
  attributes: {
    Title: string;
    Excerpt: string;
    Slug: string;
    ReadMoreLink: string;
    ServicesList: string;
    GalleryImages: any;
    Featured: any;
    CoverImage: {
      data: {
        attributes: {
          url: string;
          mime: string;
          alternativeText: string | null;
        };
      };
    };
    CoverVideoPosterImage: {
      data: {
        attributes: {
          url: string;
          alternativeText?: string;
          mime: string;
        };
      };
    };
  };
}

export default function CaseStudyMenu() {
  const [caseStudies, setCaseStudies] = useState<CaseStudy[]>([]);
  const [loading, setLoading] = useState(true);

  const [modalImages, setModalImages] = useState<any | null>(null);

  const [open, setOpen] = useState(false);

  const handleReadMore = (images: string[]) => {
    setModalImages(images);
  };

  useEffect(() => {
    const fetchCaseStudies = async () => {
      try {
        const res = await fetch(`${API_BASE_URL}/api/case-studies?populate=deep`, {
          headers: {
            Authorization: `Bearer ${STRAPI_API_TOKEN}`,
          },
        });
        const json = await res.json();
        const featuredItems = json?.data
          .filter((item: CaseStudy) => item?.attributes?.Featured === true)
          .slice(0, 4);
        setCaseStudies(featuredItems);
      } catch (err) {

      } finally {
        setLoading(false);
      }
    };

    fetchCaseStudies();
  }, []);



  return (
    <div className={`${style.wrapper} space-y-6 `}>

      <h2 className={`${style.main_title} text-2xl font-bold text-white mb-10`} >Our Works</h2>

      {loading ? (
        <p className="text-white"></p>
      ) : (
        <div className={`${style.scroll_custom} grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6`} onWheel={(e) => e.stopPropagation()}>
          {caseStudies.slice(0, 4).map((study) => {

            const { Title, Excerpt, Slug, CoverImage, CoverVideoPosterImage } = study?.attributes;
            const alt = CoverImage?.data?.attributes?.alternativeText || Title;
            const imageUrl = CoverImage?.data?.attributes?.url;

            let is_video = false;
            let videoPoster = "";

            if (CoverImage?.data?.attributes?.mime.indexOf("video") != -1) {
              videoPoster = CoverVideoPosterImage?.data?.attributes?.url || "";
              is_video = true;
            }

            return (
              <div
                key={study.id}
                onClick={(e) => {
                  // const images = study.attributes.GalleryImages.data.map((img: any) => ({
                  //   src: `${process.env.NEXT_PUBLIC_STRAPI_API_BASE || ''}${img.attributes.url}`,
                  //   title: img.attributes.alternativeText || undefined,
                  // }));
                  // handleReadMore(images);
                  // setOpen(true);

                }}
                className="rounded-lg block bg-white  shadow overflow-hidden hover:shadow-lg transition-shadow duration-300 cursor-pointer"
              >
                   <Link
                    href={`/case-studies/${Slug}`} >
                <div className="relative w-full h-48">

                  {is_video ? (<>
                    <video
                      src={`${process.env.NEXT_PUBLIC_STRAPI_API_BASE || ''}${imageUrl}`}
                      autoPlay
                      loop
                      muted
                      poster={`${process.env.NEXT_PUBLIC_STRAPI_API_BASE || ''}${videoPoster}`}
                      playsInline
                      className="w-full h-full object-cover "
                    ></video>
                  </>) : (<>
                    <Image
                      src={`${process.env.NEXT_PUBLIC_STRAPI_API_BASE}${imageUrl}`}
                      alt={alt}
                      fill
                      className="object-cover"
                      loading="lazy"
                    />
                  </>)}
                </div>
                <div className="p-4">

                  <h3 className="font-medium text-black text-sm mb-2">{Title}</h3>
                  <p className="text-xs text-black mb-1">{Excerpt}</p>
                
                  <span className="text-black text-sm hover:underline"

                  >Read More</span>
                 

                </div>
                 </Link>
              </div>
            );
          })}

        </div>
      )}
      {modalImages && (
        <GalleryPopup open={open} setOpen={setOpen} slides={modalImages} />
      )}
    </div>
  );
}
