'use client';

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { fetchFromStrapi } from "@/lib/api/strapi";
import { API_BASE_URL, STRAPI_API_TOKEN } from "@/lib/config";
import style from "./NewsletterMenu.module.css";
import { CtaButton } from "@/components/ui/CTAButton/CtaButton";

type NewsletterEntry = {
  id: number;
  attributes: {
    title?: string;
    HTMLfile?: {
      data?: {
        attributes?: {
          url?: string;
        };
      };
    };
    cover?: {
      data?: {
        attributes?: {
          url?: string;
          alternativeText?: string;
        };
      };
    };
    publishedAt?: string;
    createdAt?: string;
  };
};

const STRAPI_BASE_URL = process.env.NEXT_PUBLIC_STRAPI_API_BASE || "";
const PAGE = 1;
const PAGE_SIZE = 6;

export default function NewsletterMenu() {
  const [items, setItems] = useState<NewsletterEntry[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    async function loadNewsletters() {
      try {

        const response = await fetch(`${API_BASE_URL}/api/newsletters?populate=deep&sort=createdAt:desc&pagination[limit]=6`,
          {
            headers: {
              Authorization: `Bearer ${STRAPI_API_TOKEN}`,
            },
          }
        );

        const data = await response.json();

        console.log("Fetched newsletters:", data.data);

        if (!cancelled) {
          setItems(data.data ?? []);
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

 

  const formatDate = (value?: string) => {
    if (!value) return "";
    try {
      const date = new Date(value);
      return date.toLocaleDateString("en-GB", {
        day: "2-digit",
        month: "2-digit",
        year: "numeric",
      }).replace(/\//g, " | ");
    } catch {
      return "";
    }
  };

  const renderContent = () => {
    if (loading) {
      return (
        <p className="text-sm text-zinc-400">Loading newsletters...</p>
      );
    }

    if (error) {
      return (
        <p className="text-sm text-red-400">{error}</p>
      );
    }

    if (!items.length) {
      return (
        <p className="text-sm text-zinc-400">No newsletters available.</p>
      );
    }

    return (
      <div className={`${style.scroll_custom} grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6`} onWheel={(e) => e.stopPropagation()}>
        {items.map((post) => {
          const coverUrl = post.attributes.cover?.data?.attributes?.url
            ? `${STRAPI_BASE_URL}${post.attributes.cover.data.attributes.url}`
            : "/images/newsletter/post-placeholder.jpg";

          const href =
            post.attributes.HTMLfile?.data?.attributes?.url
              ? `${STRAPI_BASE_URL}${post.attributes.HTMLfile.data.attributes.url}`
              : "/newsletter";

          return (
            <div key={post.id} className="bg-white rounded-lg shadow overflow-hidden">
               <Link href={`${href}`} >
              <div className="relative w-full h-48">
                <Image
                  src={coverUrl}
                  alt={post.attributes.cover?.data?.attributes?.alternativeText || (post.attributes.title ?? "Newsletter cover")}
                  fill
                  className="object-cover"
                />
              </div>
              <div className="p-4 flex flex-col space-y-2">
                <div className="item1 grow-2">
                  <h3 className={`${style.card_title} font-medium text-black text-sm mb-2 min-h-10`}>
                    {post.attributes?.title || "Untitled Newsletter"}
                  </h3>
                </div>
                <div className="item2 grow-1">
                 <Link href={`${href}?download`} className="text-black text-sm hover:underline">
                  Download
                </Link>
                </div>
              </div>
              </Link>
            </div>
          );
        })}
      </div>
    );
  };

  return (
    <div className={`${style.wrapper} space-y-6 py-20 pl-20`}>
      <div className="header flex justify-between items-center mb-10">
        <div className="item">
          <h2 className={`${style.main_title} text-2xl font-bold text-white `}>Newsletter</h2>
        </div>
        <div className="item2">
          <CtaButton text={"View All"} href={"/newsletter"} className="cta-button mt-3" />
        </div>
      </div>
      {renderContent()}
    </div>
  );
}