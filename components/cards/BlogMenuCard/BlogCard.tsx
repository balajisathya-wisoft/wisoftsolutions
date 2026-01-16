import Image from "next/image"
import Link from "next/link"
import style from "./blog-card.module.css"
import { CtaButton } from "@/components/ui/CTAButton/CtaButton"
interface BlogCardProps {
  title: string
  imageUrl: string
  slug: string,
  showReadMore?: boolean;
}

export function BlogCard({ title, imageUrl, slug, showReadMore = true }: BlogCardProps) {

  return (
    <div className="rounded-lg   text-white">
      <Link href={`/blog/${slug}`} className="">
        <div className="relative h-[250px] w-full rounded-lg mb-3 ">
          <Image className={`${style.img} rounded-lg `} src={`${imageUrl}`} alt={title} layout="fill" objectFit="cover" />
        </div>
        <div className={`${style.text_container} p-4`} >
          <h3 className="text-lg font-semibold mb-2">{title}</h3>

          {showReadMore && (
            <>
            <CtaButton text={"Read More"} href={`/blog/${slug}`} className="cta-button" />
            </>
          )}
        </div>
      </Link>
    </div>
  )
}