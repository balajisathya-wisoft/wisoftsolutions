import axios from "axios";
import { notFound } from "next/navigation";

const STRAPI_URL = process.env.STRAPI_API_URL || "https://cms-m38.wisoftsolutions.com/api";
// const STRAPI_TOKEN = process.env.STRAPI_API_TOKEN || "259f3566ae9d89f0bde0af6df9fe9d393c6142b0bafee0527c4137470ccd0e01c4a9f125fe5da65a03a560b3b8d0a751b4a128e651fa0df50176fd3a51590c8a43db7431d94d91180184dae18485b7f5e2f2bb31cd1115aa8621b3de8878a3c53c0585dd616bfb37d0cc76d8412204929bc75d7711ca6ac2eeb4761c9e94bb86";

const STRAPI_TOKEN = process.env.STRAPI_API_TOKEN ||  "fa886685619ccd9cbf213060650a806344ff79f0dca365737b6ce655d3936a78448a9e5f09675bcc19bd096fd8296678a92241a1dc2b28addd22cecd7b54d6e5daa61ef35a13677ce9e5ed35bba763f4d29a9e189231dc934b08b866ee1dd1485b0ee17c4814446701ad04f14ac479c491d256652d628c64cd8c218f06e4dac7";



if (!STRAPI_URL) {
  throw new Error("STRAPI_API_URL environment variable is not set.");
}

if (!STRAPI_TOKEN) {
  throw new Error("STRAPI_API_TOKEN environment variable is not set.");
}

export async function fetchFromStrapi<T>(endpoint: string, options: object = {}): Promise<T | undefined> {
  try {

    const res = await axios.get<T>(`${STRAPI_URL}${endpoint}`, {
      headers: {
        Authorization: `Bearer ${STRAPI_TOKEN}`,
        "Content-Type": "application/json",
      },
      ...options,
    });

    return res.data;
  } catch (error: any) {
    console.error("Error fetching data from Strapi:", endpoint);
    return undefined;
  }
}
