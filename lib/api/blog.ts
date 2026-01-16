import { Blogs,BlogsCategory,BlogsCategoryDetails } from "@/types/blog";
import { cache } from 'react';
import { fetchFromStrapi } from "./strapi";
import { StrapiServiceResponse,StrapiCategoryResponse } from "@/types/StrapiServiceResponse";


export async function getCategoryPageDataBySlug(slug: string, page: number=1, pageSize: number=6): Promise<BlogsCategory | null> {

  const BlogPageRes = await fetchFromStrapi(`/pages?slug=category&populate=deep`) as { data: StrapiCategoryResponse };
  const CategoriesRes = await fetchFromStrapi<{ data: any[] }>(`/blog-categories?populate=deep&pagination[page]=${page}&pagination[pageSize]=${pageSize}`);

  const blog_page_data = BlogPageRes.data;
  const categories = CategoriesRes;

  return {
    blog_page_data,
    categories
  };
}


export async function getCategoryDetailsPageDataBySlug(slug: string): Promise<BlogsCategoryDetails | null> {

  const BlogPageRes = await fetchFromStrapi(`/pages?slug=category&populate=deep`) as { data: StrapiCategoryResponse };
  const BlogsRes = await fetchFromStrapi<{ data: any[] }>(`/blog-categories?filters[slug][$eq]=${slug}`);
  const CategoriesRes = await fetchFromStrapi<{ data: any[] }>(`/blog-categories?populate=deep`);

  const blog_single_page_data = BlogPageRes.data;
  const blogs = BlogsRes;
  const categories = CategoriesRes;

  return {
    blog_single_page_data,
    blogs,
    categories
  };
}




export async function getPageDataBySlug(slug: string, page: number=1, pageSize: number=6): Promise<Blogs | null> {

  const BlogPageRes = await fetchFromStrapi(`/pages?slug=blog&populate=deep`) as { data: StrapiServiceResponse };
  const BlogsRes = await fetchFromStrapi<{ data: any[] }>(`/blogs?populate=deep&sort=createdAt:desc&pagination[page]=${page}&pagination[pageSize]=${pageSize}`);

 

  const blog_page_data = BlogPageRes.data;
  const blogs = BlogsRes;

  return {
    blog_page_data,
    blogs,
  };
}


export async function getBlogBySlug(slug: string): Promise<any | null> {

  const BlogPageRes = await fetchFromStrapi(`/blogs?slug=${slug}&populate=deep`) as { data: any };
  const BlogsRes = await fetchFromStrapi<{ data: any[] }>(`/blogs?populate=deep&sort=createdAt:desc`);


  const blog_single_page_data = BlogPageRes.data;
  const blogs = BlogsRes;

  return {
    blog_single_page_data,
    blogs
  };
}

export const getCategoriesDataBundle = cache(getCategoryPageDataBySlug);

export const getCategoriesDetailsPageDataBundle = cache(getCategoryDetailsPageDataBySlug);

export const getPageDataBundle = cache(getPageDataBySlug);

export const getBlogBundle = cache(getBlogBySlug);







