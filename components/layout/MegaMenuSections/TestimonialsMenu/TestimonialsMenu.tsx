import Image from "next/image";
import { useEffect, useState } from "react";
import style from "./TestimonialsMenu.module.css";
import YouTubeModal from "@/components/popups/YouTubeModal/YouTubeModal";
import { PlayButtonIcon } from "@/components/ui/PlayButtonIcon/PlayButtonIcon";
import { API_BASE_URL, STRAPI_API_TOKEN } from "@/lib/config";

interface Testimonial {
  id: number;
  name: string;
  role: string;
  company: string;
  image: string;
  videoUrl: string;
}

export default function TestimonialsMenu({ menuData }: { menuData: any }) {
  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [video, setIsVideo] = useState<any | null>(false);
  const [isOpen, setIsOpen] = useState(false);
  const [hoveredCard, setHoveredCard] = useState<number | null>(null);

  useEffect(() => {
    async function fetchTestimonials() {
      setLoading(true);
      try {
        const res = await fetch(
          `${API_BASE_URL}/api/testimonials?populate=deep`,
          {
            headers: {
              Authorization: `Bearer ${STRAPI_API_TOKEN}`,
            },
          }
        );
        const data = await res.json();

        const formatted: Testimonial[] = data.data.map((item: any) => ({
          id: item.id,
          name: item.attributes.Name,
          role: item.attributes.Designation.split(",")[0] || "",
          company: item.attributes.Designation.split(",")[1]?.trim() || "",
          image: `${API_BASE_URL}${item.attributes.ProfileImage.data.attributes.url}`,
          videoUrl: item.attributes.YouTubeURL,
        }));

        setTestimonials(formatted);
      } catch (error) {
        console.error("Failed to fetch testimonials", error);
      } finally {
        setLoading(false);
      }
    }

    fetchTestimonials();
  }, []);

  return (
    <div className={`${style.wrapper} space-y-6  w-full`}>
      <h2 className={`${style.main_title} text-2xl font-bold text-white mb-10`} >Testimonials</h2>

      {loading ? (
        <div className="text-white"></div>
      ) : (
        <div className={`${style.scroll_custom} grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 px-2 cursor-pointer `} onWheel={(e) => e.stopPropagation()}>
          {testimonials.map((t) => (
            <div key={t.id} className="rounded-lg overflow-hidden shadow relative w-[100%]"
              onClick={() => {
                setIsOpen(true);
                setIsVideo(t.videoUrl);
              }

              }
              onMouseEnter={() => setHoveredCard(t.id)}
              onMouseLeave={() => setHoveredCard(null)}
            >
              {/* Thumbnail Image */}
              <div className="relative w-full h-70">
                <Image
                  src={t.image}
                  alt={t.name}
                  fill
                  className="object-cover rounded-lg"
                />
                {t.videoUrl && (
                  <button aria-label="Play Button" className="absolute top-2 right-2 z-10 rounded-full p-2 ">
                    <PlayButtonIcon hovered={hoveredCard === t.id} />
                  </button>
                )}
              </div>
              {/* Info */}
              <div className="py-3  text-white">
                <p className="font-semibold text-md">{t.name}</p>
                <p className="text-sm text-zinc-400">
                  {t.role} · {t.company}
                </p>
              </div>
            </div>
          ))}
        </div>
      )}
      <YouTubeModal
        videoId={video}// Replace with your own video ID
        open={isOpen}
        onOpenChange={setIsOpen}
      />
    </div>
  );
}
