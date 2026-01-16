"use client";

import React, { useState } from "react";
import { useFormik } from "formik";
import * as Yup from "yup";
import style from "./subscribe.module.css";
import { API_BASE_URL, STRAPI_NEWSLETTER_API_TOKEN } from "@/lib/config";


declare const attribution: {
  utm_source?: string;
  utm_medium?: string;
  utm_campaign?: string;
  utm_term?: string;
  utm_content?: string;
  gclid?: string;
  referrer?: string;
};

declare const identifyVisitorToSalesIQ:
  | ((name: string, email: string, phone?: string, traits?: Record<string, any>) => void)
  | undefined;

type Props = {
  endpoint?: string;
  placeholder?: string;
  websiteOrigin?: string;
};

const NewsletterSubscribe: React.FC<Props> = ({
  endpoint,
  placeholder = "Enter Your Email",
  websiteOrigin = "India",
}) => {
  const [loading, setLoading] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submitSuccess, setSubmitSuccess] = useState<string | null>(null);

  const SUBSCRIBE_ENDPOINT =
    endpoint ||
    (typeof API_BASE_URL !== "undefined"
      ? `${API_BASE_URL}/api/news-letters`
      : "/api/news-letters");

  const validationSchema = Yup.object({
    email: Yup.string().email("Invalid email").required("Email is required"),
  });

  const formik = useFormik({
    initialValues: { email: "" },
    validationSchema,
    onSubmit: async (values, { resetForm }) => {
      setLoading(true);
      setSubmitError(null);
      setSubmitSuccess(null);

      try {
        if (typeof identifyVisitorToSalesIQ === "function") {
          identifyVisitorToSalesIQ(values.email, values.email, undefined, {
            "UTM Source": attribution?.utm_source,
            "UTM Medium": attribution?.utm_medium,
            "UTM Campaign": attribution?.utm_campaign,
            "UTM Term": attribution?.utm_term,
            "UTM Content": attribution?.utm_content,
            GCLID: attribution?.gclid,
            Referrer: attribution?.referrer,
          });
        }

        const payload = {
          data: {
            email: values.email,
            WebsiteOrigin: websiteOrigin
          },
        };

        const res = await fetch(SUBSCRIBE_ENDPOINT, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            ...(typeof STRAPI_NEWSLETTER_API_TOKEN !== "undefined"
              ? { Authorization: `Bearer ${STRAPI_NEWSLETTER_API_TOKEN}` }
              : {}),
          },
          body: JSON.stringify(payload),
        });

        const data = await res.json();

        if (res.ok && data?.data?.id) {
          setSubmitSuccess("Thanks for subscribing!");
          resetForm();
        } else {
          const apiMsg =
            data?.error?.message ||
            data?.message ||
            "Subscription failed. Please try again.";
          setSubmitError(apiMsg);
        }
      } catch (err) {
        setSubmitError("Please try again.");
        // eslint-disable-next-line no-console
        console.error(err);
      } finally {
        setLoading(false);
      }
    },
  });

  const { handleSubmit, handleChange, handleBlur, values, errors, touched } = formik;

  return (
    <form onSubmit={handleSubmit} className="mt-3 flex items-center gap-3 relative" noValidate>
      <label htmlFor="email" className="sr-only">
        Email address
      </label>

      <input
        id="email"
        name="email"
        type="email"
        placeholder={placeholder}
        autoComplete="email"
        aria-label="Email address"
        aria-invalid={touched.email && !!errors.email}
        aria-describedby={touched.email && errors.email ? "email-error" : undefined}
        className={`${style.input} w-full`}
        value={values.email}
        onChange={handleChange}
        onBlur={handleBlur}
        disabled={loading}
        required
      />

      <button
        type="submit"
        disabled={loading}
        className={style.cta}
        aria-label="Subscribe"
      >
        {loading ? "..." : "Subscribe"}
      </button>


      <div className={`w-full mt-20 ${style.error_label}`}>
        {touched.email && errors.email && (
          <p id="email-error" className="mt-2 text-sm text-red-500">
            {errors.email}
          </p>
        )}
        {submitError && <p className="mt-2 text-sm text-red-600">{submitError}</p>}
        {submitSuccess && <p className="mt-2 text-sm text-green-600">{submitSuccess}</p>}
      </div>
    </form>
  );
};

export default NewsletterSubscribe;
