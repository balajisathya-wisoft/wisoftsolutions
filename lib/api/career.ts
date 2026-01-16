import { cache } from "react";

import { Blogs, BlogsCategory, BlogsCategoryDetails } from "@/types/career";
import {
  StrapiCategoryResponse,
  StrapiServiceResponse,
} from "@/types/StrapiServiceResponse";

import { fetchFromStrapi } from "./strapi";

export async function getJobsAndDepartmentsDataBySlug(
  slug: string,
  page: number = 1,
  pageSize: number = 6
): Promise<BlogsCategory | null> {
  const JobListRes = (await fetchFromStrapi(`/career-portals`)) as {
    data: StrapiCategoryResponse;
  };
  const DepartmentsRes = await fetchFromStrapi<{ data: any[] }>(
    `/departments?populate=deep`
  );

  const jobs_data = JobListRes.data;
  const categories = DepartmentsRes;

  return {
    jobs_data,
    categories,
  };
}

export async function getCategoryDetailsPageDataBySlug(
  slug: string
): Promise<BlogsCategoryDetails | null> {
  const BlogPageRes = (await fetchFromStrapi(
    `/pages?slug=category&populate=deep`
  )) as { data: StrapiCategoryResponse };
  const BlogsRes = await fetchFromStrapi<{ data: any[] }>(
    `/blog-categories?filters[slug][$eq]=branding`
  );
  const CategoriesRes = await fetchFromStrapi<{ data: any[] }>(
    `/blog-categories?populate=deep`
  );

  const blog_single_page_data = BlogPageRes.data;
  const blogs = BlogsRes;
  const categories = CategoriesRes;

  return {
    blog_single_page_data,
    blogs,
    categories,
  };
}

export async function getPageDataBySlug(
  slug: string,
  page: number = 1,
  pageSize: number = 6
): Promise<Blogs | null> {
  const CareerPageRes = (await fetchFromStrapi(
    `/pages?slug=career&populate=deep`
  )) as { data: StrapiServiceResponse };
  const CareersRes = await fetchFromStrapi<{ data: any[] }>(
    `/blogs?populate=deep&pagination[page]=${page}&pagination[pageSize]=${pageSize}`
  );
  const career_page_data = CareerPageRes.data;
  const carees_post = CareersRes;

  return {
    career_page_data,
    carees_post,
  };
}

export async function getCareerBySlug(slug: string): Promise<any | null> {
  const CareerPageRes = (await fetchFromStrapi(
    `/career-portals?slug=${slug}&populate=deep`
  )) as { data: any };
  const career_single_page_data = CareerPageRes.data;
  return {
    career_single_page_data,
  };
}

export async function getJobsByDepartment(
  department: string
): Promise<any | null> {
  const JobsRes = (await fetchFromStrapi(
    `/career-portals?filters[department][Name][$eq]=${department}&populate=deep`
  )) as { data: any };
  const JobsByDepartment = JobsRes.data;
  return {
    JobsByDepartment,
  };
}

export const getJobsAndDepartmentsDataBundle = cache(
  getJobsAndDepartmentsDataBySlug
);

export const getPageDataBundle = cache(getPageDataBySlug);

export const getCareerSingleDetailsBundle = cache(getCareerBySlug);

export const getJobsByDepartmentBundle = cache(getJobsByDepartment);
