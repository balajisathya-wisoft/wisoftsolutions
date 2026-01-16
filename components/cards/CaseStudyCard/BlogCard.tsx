import Image from "next/image";
import Link from "next/link";
import style from "./blog-card.module.css";
import { CtaButton } from "@/components/ui/CTAButton/CtaButton";
import React, { useMemo } from "react";
interface BlogCardProps {
  title?: string
  imageUrl?: string
  slug?: string,
  showReadMore?: boolean;
  buttonText?: string;
  isLoading?: boolean;
  postType?:string
}

const FALLBACK_IMAGE = "data:image/gif;base64,R0lGODlhAQABAAD/ACwAAAAAAQABAAACADs=";


export const BlogCard = React.memo(function BlogCard({
  title = "",
  imageUrl = "",
  slug = "",
  showReadMore = true,
  buttonText = "Read More",
  isLoading = false,
  postType ="blog",
}: BlogCardProps) {

  if (isLoading) {
    return (
      <div className={`${style.blog_card_wrapper} ${style.skeleton} rounded-lg text-white`} aria-hidden="true">
        <div className={`${style.shimmerBlock} ${style.imageSkeleton}`} />
        <div className={`${style.text_container} pb-4 md:pb-4 lg:p-4`}>
          <span className={`${style.shimmerBlock} ${style.lineSkeleton}`} />
          <span className={`${style.shimmerBlock} ${style.lineSkeleton}`} />
          <span className={`${style.shimmerBlock} ${style.lineSkeletonShort}`} />
        </div>
      </div>
    )
  }

  return (
    <div className={`${style.blog_card_wrapper} rounded-lg   text-white`}>
      <Link aria-label={title || "Blog post"} href={slug ? `/${postType}/${slug}` : `#`} className="">
        <div className="relative h-full w-full rounded-lg mb-3 overflow-hidden">
          <Image className={`${style.img} rounded-lg `} width={600} height={400} src={`${imageUrl || FALLBACK_IMAGE}`} alt={title || "Blog image"} />
        </div>
        <div className={`${style.text_container} pb-4 md:pb-4 lg:p-4`} >
          <h3 className="text-lg font-semibold mb-3 md:mb-3 xl:mb-5 main_text">{title}</h3>
          {showReadMore && (
            <>
              <CtaButton text={buttonText} href={`/${postType}/${slug}`} className="cta-button" />
            </>
          )}
        </div>
      </Link>
    </div>
  );
});
