import { cache } from 'react';
import { AboutUs } from "@/types/about-us";
import { fetchFromStrapi } from "./strapi";
import { StrapiServiceResponse } from "@/types/StrapiServiceResponse";


export async function fetchBundle(slug: string): Promise<AboutUs | null> {

  const aboutUsRes = await fetchFromStrapi(`/pages?slug=about-us&populate=deep`) as { data: StrapiServiceResponse };
  const clientRes = await fetchFromStrapi<{ data: any[] }>(`/clients?populate=deep`);
  const BlogsRes = await fetchFromStrapi<{ data: any[] }>(`/blogs?populate=deep&sort=createdAt:desc`);

  const about_us = aboutUsRes.data;
  const blogs = BlogsRes?.data;

  const clients = clientRes?.data.map((client) => ({
    id: client.id,
    name: client.attributes.Name,
    logoUrl: `${process.env.NEXT_PUBLIC_STRAPI_API_BASE}${client.attributes.Logo.data.attributes.url}`,
  }));

  return {
    about_us,
    clients,
    blogs,
  };
}

export const getAboutUsBundle = cache(fetchBundle);

