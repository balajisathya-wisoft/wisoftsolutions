import Image from 'next/image';

import { cn } from '@/lib/utils';
import { VideoModal } from '@/components/ui/VideoModal';
import YouTubeModal from '@/components/popups/YouTubeModal/YouTubeModal';
import { useState } from 'react';
import { PlayButtonIcon } from '@/components/ui/PlayButtonIcon/PlayButtonIcon';
import style from "./TestimonialCard.module.css";

export function TestimonialCard({
  data,
  isActive,
  onHover,
  openVideo
}: {
  data: any;
  isActive: boolean;
  onHover: () => void;
  openVideo:()=> void;
}) {

  const [isHovered, setIsHovered] = useState(false);

  return (
    <div

      onClick={openVideo}
      onMouseEnter={() =>{onHover(); setIsHovered(true);}}
      onMouseLeave={() => setIsHovered(false)}
      className={cn(
        'relative  rounded-md overflow-hidden cursor-pointer transition-all',
        isActive ? 'border-2 border-[#a3be23]' : 'border border-transparent'
      )}
    >
      <Image
        src={`${process.env.NEXT_PUBLIC_STRAPI_API_BASE || ''}${data.attributes.ProfileImage.data.attributes.url}`}
        alt={data.attributes.ProfileImage.data.attributes.alternativeText || ""}
        width={300}
        height={300}
        unoptimized
        className={`${style.featured_image} object-cover w-full h-full`}
      />
      <button aria-label="Play Button" className="absolute top-2 right-2 z-10 rounded-full p-2 ">
         <PlayButtonIcon hovered={isHovered} />
      </button>
     
    </div>
  );
}
