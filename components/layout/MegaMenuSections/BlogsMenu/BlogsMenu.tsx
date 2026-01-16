'use client';

import { BlogCard } from "@/components/cards/BlogMenuCard/BlogCard";
import Image from "next/image";
import { useEffect, useState } from "react";
import style from "./BlogsMenu.module.css";
import { API_BASE_URL, STRAPI_API_TOKEN } from "@/lib/config";
import styles from "yet-another-react-lightbox/styles.css";

interface Blog {
  id: number;
  title: string;
  image: string;
  slug: string;
}

export default function BlogsMenu() {
  const [blogPosts, setBlogPosts] = useState<Blog[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchBlogs() {
      setLoading(true);
      try {
        const res = await fetch(`${API_BASE_URL}/api/blogs?populate=deep&sort=createdAt:desc&pagination[limit]=6`,
          {
            headers: {
              Authorization: `Bearer ${STRAPI_API_TOKEN}`,
            },
          }
        );
        const data = await res.json();

        const formatted = data.data.map((item: any) => ({
          id: item.id,
          slug: item.attributes.Slug,
          title: item.attributes.Title,
          image: item.attributes.CoverImage?.data?.attributes?.url
            ? `${API_BASE_URL}${item.attributes.CoverImage.data.attributes.url}`
            : "/placeholder.jpg",
        }));

        setBlogPosts(formatted);
      } catch (err) {
        console.error("Failed to load blogs", err);
      } finally {
        setLoading(false);
      }
    }

    fetchBlogs();
  }, []);

  return (
    <div className={`${style.wrapper} space-y-6 `}>

      <h2 className={`${style.main_title} text-2xl font-bold text-white mb-10`} >Blogs</h2>

      {loading ? (
        (<></>)
      ) : (
        <div className={`${style.scroll_custom} grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-4`} onWheel={(e) => e.stopPropagation()}>
          {blogPosts.slice(0, 6).map((post, i) => (

            <BlogCard
              key={i}
              title={post.title}
              slug={post.slug}
              imageUrl={post.image}
              showReadMore={false}
            />

          ))}

        </div>
      )}

    </div>
  );
}
