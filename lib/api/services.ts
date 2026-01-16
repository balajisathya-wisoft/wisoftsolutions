import { cache } from 'react';
import { fetchFromStrapi } from './strapi';



async function fetchBundle(slug: string): Promise<any> {
  
  const [serviceRes, clientRes, blogsRes] = await Promise.all([
    fetchFromStrapi(`/services?slug=${slug}&populate=deep`) as Promise<{ data: any }>,
    fetchFromStrapi(`/clients?populate=deep`) as Promise<{ data: any[] }>,
    fetchFromStrapi(`/blogs?populate=deep&sort=createdAt:desc`) as Promise<{ data: any[] }>,
  ]);

  const service = serviceRes?.data; 
  const blogs = blogsRes?.data ?? [];
  const clients = (clientRes?.data ?? []).map((c: any) => ({
    id: c.id,
    name: c.attributes.Name,
    logoUrl: `${process.env.NEXT_PUBLIC_STRAPI_API_BASE}${c.attributes.Logo.data.attributes.url}`,
  }));

  return { service, clients, blogs };
}


export const getServiceBundle = cache(fetchBundle);
