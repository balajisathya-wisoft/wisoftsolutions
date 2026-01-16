import { API_BASE_URL, STRAPI_API_TOKEN } from "@/lib/config";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import styles from "./CareersMenu.module.css";
import { CtaButton } from "@/components/ui/CTAButton/CtaButton";

export default function CareersMenu() {

  const [items, setItems] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    async function loadNewsletters() {
      try {

        const response = await fetch(`${API_BASE_URL}/api/career-portals?filters&populate=deep&pagination[limit]=2`,
          {
            headers: {
              Authorization: `Bearer ${STRAPI_API_TOKEN}`,
            },
          }
        );

        const data = await response.json();

        console.log("Fetched newsletters:", data.data);

        if (!cancelled) {
          setItems(data.data);
        }
      } catch (err) {
        if (!cancelled) {
          setError("Unable to fetch newsletters right now.");
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    loadNewsletters();

    return () => {
      cancelled = true;
    };
  }, []);


  return (
    <div className="space-y-6 py-20 pl-20">
      {/* Heading */}
      <div>
        <div className="header flex flex-row justify-between  mb-10">
          <div className="title">
            <h2 className={`${styles.main_title} text-2xl font-bold text-white `}>Careers</h2>
          </div>
          <div className="btn">
            <CtaButton text={" View Details"} href={`/career/`} className="cta-button mt-3" />
          </div>
        </div>
        <p className="text-white max-w-3xl mt-2">
          At Wisoft, a career is not just a job — it is an opportunity to be part of something bigger. We believe in fostering a dynamic and inclusive work environment where innovation thrives, ideas are heard, and talents are nurtured.
        </p>
        <p className="text-white mt-2 max-w-3xl">
          Join our passionate team of professionals who are driven by the desire to make a difference. Explore exciting career opportunities and embark on a journey of growth, learning, and fulfillment with us.
        </p>
      </div>

      {items.length > 0 && (
        <div className="wrapper">
          <div className="header">
            <h2 className="text-2xl font-bold text-white mb-4">Openings</h2>
          </div>
          <div className={`${styles.scroll_custom}`} onWheel={(e) => e.stopPropagation()}>
            <div className="body space-y-6">
              {items.map((item) => {
                const slug = item.attributes.slug || item.id;
                return (
                  <div
                    key={item.id}
                    className="text-white border-b border-zinc-700 pb-6 flex flex-row justify-between"
                  >
                    <div className="item1">
                      <h3 className="font-semibold text-lg">
                        {item.attributes.title}
                      </h3>

                      <p className="text-sm text-white-400">
                        Location: {item.attributes.Location}
                      </p>

                      <p className="text-sm text-white-400">
                        Job Type: {item.attributes.JobType}
                      </p>

                      <p className="text-xs text-white-500 mt-1">
                        Posted: {item.attributes.Date}
                      </p>
                    </div>
                    <div className="item2">
                      <CtaButton text={" View More Details"} href={`/career/${slug}`} className="cta-button mt-3" />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
