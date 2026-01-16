import { cache } from 'react';
import { fetchFromStrapi } from "./strapi";



export async function getPageDataBySlug(slug: string): Promise<any | null> {

   const [TestimonialPageRes, TestimonialRes] = await Promise.all([
    fetchFromStrapi(`/pages?slug=testimonial&populate=deep`) as Promise<{ data: any }>,
    fetchFromStrapi(`/testimonials?populate=deep`) as Promise<{ data: any }>,
  ]);

  const testimonial_page_data = TestimonialPageRes.data;
  const testimonials = TestimonialRes;

  return {
    testimonial_page_data,
    testimonials,
  };
}

export const getPageDataBundle = cache(getPageDataBySlug);









