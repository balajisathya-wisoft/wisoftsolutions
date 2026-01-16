import { fetchFromStrapi } from "./strapi";

// lib/api.ts
export interface Testimonial {
  id: string;
  name: string;
  company: string;
  quote: string;
  image: string;
  featured?: boolean;
}

export async function fetchTestimonials(): Promise<any> {

     const [testRes] = await Promise.all([
        fetchFromStrapi("/api/testimonials?populate=deep") as Promise<{ data: any }>,
        // fetchFromStrapi("/blogs?populate=deep"),
      ]);
    
  
    
    //   const clients = clientsRes.data.map((client:any) => ({
    //     id: client.id,
    //     name: client.attributes.Name,
    //     logoUrl: `${process.env.NEXT_PUBLIC_STRAPI_API_BASE}${client.attributes.Logo.data.attributes.url}`,
    //   }));
    
      return {
        testimonals: testRes.data,
      };
    

}
