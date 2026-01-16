import Image from "next/image"
import Link from "next/link"
import styles from "./case-study.module.css"

interface CaseStudyCardProps {
  title: string
  excerpt: string
  imageUrl: string
  readMoreUrl?: string
}

export default function CaseStudyCard({
  title,
  excerpt,
  imageUrl,
  readMoreUrl,
}: CaseStudyCardProps) {
  return (
    <div className={`${styles.card} relative overflow-hidden  shadow-lg`}>
      <Image
        src={imageUrl}
        alt={title}
        width={621}
        height={500}
        className="w-full h-auto object-cover"
      />

      <div className={`${styles.textOverlay} info-card absolute px-5 py-4 reset-0 shadow-md`}>
        <p className="text-xs    mb-3 ">{title}</p>
        <h3 className="text-base font-bold leading-snug mb-2 ">{excerpt}</h3>
        {readMoreUrl && (
          <Link href={readMoreUrl} className="text-sm text-blue-500 underline ">
            Read More
          </Link>
        )}
      </div>
    </div>
  )
}
