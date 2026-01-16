"use client";
import { useEffect } from "react";
import { primeAttributionOnLoad } from "@/lib/salesiq";

export default function AttributionPrimer() {
  useEffect(() => {
    primeAttributionOnLoad();
  }, []);
  return null;
}
