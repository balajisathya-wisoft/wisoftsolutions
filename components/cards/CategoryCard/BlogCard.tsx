import Image from "next/image"
import Link from "next/link"
import style from "./blog-card.module.css"
import { CtaButton } from "@/components/ui/CTAButton/CtaButton"
interface BlogCardProps {
  title: string
  imageUrl: string
  slug: string,
  showReadMore?: boolean;
  buttonText?: string;
}

export function BlogCard({ title, imageUrl, slug, showReadMore = true, buttonText="Read More" }: BlogCardProps) {

  return (
    <div className={`${style.blog_card_wrapper} rounded-lg   text-white`}>
      <Link aria-label={title} href={`/blog/${slug}`} className="">
        <div className="relative h-full w-full rounded-lg mb-3 ">
          <Image className={`${style.img} rounded-lg `} width={600} height={400} src={`${imageUrl}`} alt={title} />
        </div>
        <div className={`${style.text_container} pb-4 md:pb-4 lg:p-4`} >
          <h3 className="text-lg font-semibold mb-3 md:mb-3 xl:mb-5 main_text">{title}</h3>

          {showReadMore && (
            <>
              <CtaButton text={buttonText} href={`/blog/${slug}`} className="cta-button" />
            </>
          )}
        </div>
      </Link>
    </div>
  )
}
