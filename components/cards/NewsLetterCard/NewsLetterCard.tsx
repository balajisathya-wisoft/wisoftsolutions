import Image from "next/image"
import Link from "next/link"
import { useRef } from "react";
import style from "./blog-card.module.css"
import { CtaButton } from "@/components/ui/CTAButton/CtaButton"
interface BlogCardProps {
  title: string
  imageUrl: string
  slug: string,
  showReadMore?: boolean;
  buttonText?: string;
}

export function BlogCard({ title, imageUrl, slug, showReadMore = true, buttonText = "Download" }: BlogCardProps) {

  const downloadRef = useRef<HTMLAnchorElement>(null);

  const handleDownload = () => {
    //downloadRef.current?.click();
  };

  return (
    <div className={`${style.blog_card_wrapper} rounded-lg   text-white`}>
      <a
        ref={downloadRef}
        href={slug}
        download
        style={{ display: "none" }}
      />

      <div className="relative h-full w-full rounded-lg mb-3 ">
        <Link aria-label={title} href={slug} target="_blank_" className="">
          <div className="content-wrapper">
            <Image className={`${style.img} rounded-lg mb-5`} width={600} height={400} src={`${imageUrl}`} alt={title} />
            <h3 className="text-lg font-semibold mb-3 md:mb-3 xl:mb-5 main_text">{title}</h3>
          </div>
        </Link>
      </div>
      <div className={`${style.text_container} pb-4 md:pb-4 lg:p-2`} >

        {showReadMore && (
          <>
            <CtaButton
              text={buttonText} href={`${slug}?download`} className="cta-button"
            />
          </>
        )}
      </div>

    </div>
  )
}
