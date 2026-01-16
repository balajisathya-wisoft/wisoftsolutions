import { Service } from "./service";
import { BlogSingle } from "./service";

export interface StrapiServiceResponse {
  data: {
    id: number;
    attributes: Service;
  };
  meta: any;
}

export interface StrapiCategoryResponse {
  data: {
    id: number;
    attributes: Service;
  };
  meta: any;
}



export interface StrapiBlogSingleResponse {
  data: {
    id: number;
    attributes: BlogSingle;
  };
  meta: any;
}

