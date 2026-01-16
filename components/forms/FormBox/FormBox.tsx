"use client";

import { useState,useEffect } from "react";
import { useFormik } from "formik";
import * as Yup from "yup";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import PhoneInput from 'react-phone-input-2';
import 'react-phone-input-2/lib/style.css';
import style from "./formBox.module.css"; // Assuming you have a CSS module for styles
import { useRouter } from 'next/navigation'
import { API_BASE_URL, STRAPI_LEAD_API_TOKEN } from "@/lib/config";
import ReCAPTCHA from 'react-google-recaptcha';
import { getStoredAttribution } from "@/lib/attribution";
import { getAttributionForSubmit, identifyVisitorToSalesIQ } from "@/lib/salesiq";

export function FormBox({ title }: { title: string }) {
    const router = useRouter();
    const [loading, setLoading] = useState(false);
    const attribution = getAttributionForSubmit();
    const [captchaToken, setCaptchaToken] = useState<string | null>(null);
    const [referrer, setReferrer] = useState<string>("");

     useEffect(() => {
        if (typeof window !== "undefined") {
            setReferrer(document.referrer || "Direct");
        }
    }, []);

    const getSiteName = (url: any) => {
        try {

            if (!/^https?:\/\//i.test(url)) {
                url = "https://" + url;
            }

            const parsedUrl = new URL(url);
            let hostname = parsedUrl.hostname;
            hostname = hostname.replace(/^www\./, "");
            const parts = hostname.split(".");
            const siteName = parts.length > 2 ? parts[parts.length - 2] : parts[0];

            return siteName;
        } catch (error) {
            console.error("Invalid URL:", error);
            return url;
        }
    }

    const attribution_ = getStoredAttribution();

    const formik = useFormik({
        initialValues: {
            fname: "",
            lname: "",
            email: "",
            company: "",
            phone: "",
            service: "",
            message: "",
            captchaToken: "",
        },
        validationSchema: Yup.object({
            fname: Yup.string().required("First Name is required"),
            lname: Yup.string().required("Last Name is required"),
            email: Yup.string().email("Invalid email").required("Email is required"),
            company: Yup.string().required("Company is required"),
            phone: Yup.string()
                .required("Phone is required")
                .test("len", "Phone number must be between 10 and 15 digits", (value) => {
                    if (!value) return false;
                    const digitsOnly = value.replace(/\D/g, "");
                    return digitsOnly.length >= 10 && digitsOnly.length <= 15;
                }),
            service: Yup.string().required("Please select a service"),
            message: Yup.string().required("Message is required"),
        }),
        onSubmit: async (values, { resetForm }) => {
            setLoading(true);

            try {

                identifyVisitorToSalesIQ(
                 `${values.fname} ${values.lname}`,
                    values.email,
                    values.phone,
                    {
                        "UTM Source": attribution.utm_source,
                        "UTM Medium": attribution.utm_medium,
                        "UTM Campaign": attribution.utm_campaign,
                        "UTM Term": attribution.utm_term,
                        "UTM Content": attribution.utm_content,
                        "GCLID": attribution.gclid,
                        "Referrer": attribution.referrer,
                    }
                );

                const payload = {
                    data: {
                        FirstName: values.fname,
                        LastName: values.lname,
                        Email: values.email,
                        Phone: values.phone,
                        Company: values.company,
                        Service: values.service,
                        Message: values.message,
                        WebsiteOrigin: "UAE",
                        captchaToken: values.captchaToken,
                        utm_source: attribution_.source || getSiteName(attribution_.referrer),
                        utm_medium: attribution_.medium || attribution_.category,
                        utm_campaign: attribution_.campaign,
                        utm_term: attribution_.term,
                        utm_content: attribution_.content,
                        gclid: attribution.gclid,
                        referrer: attribution_.referrer,
                        lead_source: attribution_.category,
                    },
                };

                // Make the API call to send the form data to Strapi
                const response = await fetch(
                    `${API_BASE_URL}/api/contact-us-leads`,
                    {
                        method: "POST",
                        headers: {
                            Authorization: `Bearer ${STRAPI_LEAD_API_TOKEN}`,
                            "Content-Type": "application/json",
                        },
                        body: JSON.stringify(payload),
                    }
                );

                const data = await response.json();

                if (typeof data.data.id === "number") {


                    router.push("/thank-you");
                    resetForm();
                    setLoading(false);

                } else {
                    setLoading(false);
                }

            } catch (error) {
                console.error("Submission error:", error);
            } finally {
                setLoading(false);
            }
        },
    });

    return (
        <div className={`${style.form_wrapper} relative`} >
            <div className="glare-overlay border border-white/20 rounded-xl"></div>
            <form
                onSubmit={formik.handleSubmit}
                className="  border border-white/20 rounded-xl p-6 md:p-6 lg:p-6  not-[]:  space-y-4 shadow-2xl  relative"
            >

                <h3 className="text-white text-lg font-light mb-2 py-2">{title}</h3>

 <div className="form_group grid grid-cols-1 md:grid-cols-2 gap-4">
                    {/* First Name */}
                    <div className={` ${style.form_controls}`}>
                        <Input
                            id="Fname"
                            name="fname"
                            placeholder="Enter First Name"
                            onChange={formik.handleChange}
                            onBlur={formik.handleBlur}
                            value={formik.values.fname}
                        />

                        {formik.touched.fname && formik.errors.fname && (
                            <div className={style.error_wrapper}>
                                <p className="text-red-500 text-sm mt-1">{formik.errors.fname}</p>
                            </div>
                        )}
                    </div>

                    {/* Last Name */}
                    <div className={` ${style.form_controls}`}>
                        <Input
                            id="lname"
                            name="lname"
                            placeholder="Enter Last Name"
                            onChange={formik.handleChange}
                            onBlur={formik.handleBlur}
                            value={formik.values.lname}
                        />

                        {formik.touched.lname && formik.errors.lname && (
                            <div className={style.error_wrapper}>
                                <p className="text-red-500 text-sm mt-1">{formik.errors.lname}</p>
                            </div>
                        )}
                    </div>
                </div>

                 <div className="form_group grid grid-cols-1 md:grid-cols-2 gap-4">

                {/* Email */}
                <div className={` ${style.form_controls}`}>
                    <Input
                        id="email"
                        name="email"
                        placeholder="Enter Your Email"
                        onChange={formik.handleChange}
                        onBlur={formik.handleBlur}
                        value={formik.values.email}
                    />
                    {formik.touched.email && formik.errors.email && (
                        <div className={style.error_wrapper}>
                            <p className="text-red-500 text-sm mt-1">{formik.errors.email}</p>
                        </div>
                    )}
                </div>

                {/* Phone */}
                <div className={` ${style.form_controls}`}>
                    <PhoneInput
                        country={'ae'} // Default to UAE
                        value={formik.values.phone}
                        onChange={(phone) => formik.setFieldValue('phone', phone)}
                        inputProps={{
                            name: 'phone',
                            required: true,
                            onBlur: formik.handleBlur,
                            className: 'w-full px-2 py-2  pl-12 bg-white text-black rounded-md  border  ',
                        }}
                        containerClass="w-full"
                        buttonClass="!bg-[#fff] "
                        dropdownClass="!bg-[#fff] !text-black"
                    />
                    {formik.touched.phone && formik.errors.phone && (
                        <div className={style.error_wrapper}>
                            <p className="text-red-500 text-sm mt-1">{formik.errors.phone}</p>
                        </div>
                    )}
                </div>

                </div>

                   <div className="form_group grid grid-cols-1 md:grid-cols-2 gap-4">

                 {/* Company */}
                <div className={` ${style.form_controls}`}>
                    <Input
                        id="company"
                        name="company"
                        placeholder="Enter Your Company"
                        onChange={formik.handleChange}
                        onBlur={formik.handleBlur}
                        value={formik.values.company}
                    />
                    {formik.touched.company && formik.errors.company && (
                        <div className={style.error_wrapper}>
                            <p className="text-red-500 text-sm mt-1">{formik.errors.company}</p>
                        </div>
                    )}
                </div>

                

                 {/* Service Dropdown */}
                <div className={`${style.form_controls}`}>
                    <select
                        id="service"
                        name="service"
                        onChange={formik.handleChange}
                        onBlur={formik.handleBlur}
                        value={formik.values.service}
                        className={`w-full px-3 py-2 rounded-md bg-white text-black border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-400 ${style.custom_select}`}
                    >
                        <option value="">Select a Service</option>
                        <option value="Performance Marketing">Performance Marketing</option>
                        <option value="Social Media Marketing">Social Media Marketing</option>
                        <option value="Creative Solutions">Creative Solutions</option>
                        <option value="Search Engine Optimisation (SEO)">Search Engine Optimisation (SEO)</option>
                        <option value="SMS & WhatsApp Solutions">SMS & WhatsApp Solutions</option>
                        <option value="Website Development">Website Development</option>
                        <option value="Mobile App Development">Mobile App Development</option>
                        <option value="Other">Other</option>
                    </select>

                    {formik.touched.service && formik.errors.service && (
                        <div className={style.error_wrapper}>
                            <p className="text-red-500 text-sm mt-1">{formik.errors.service}</p>
                        </div>
                    )}
                </div>

                </div>

                {/* Message */}
                <div className={` ${style.form_controls} pb-6`}>
                    <Textarea
                        id="message"
                        name="message"
                        placeholder="Tell us about the project"
                        onChange={formik.handleChange}
                        onBlur={formik.handleBlur}
                        value={formik.values.message}
                        className="min-h-[100px]"
                    />
                    {formik.touched.message && formik.errors.message && (
                        <div className={style.error_wrapper}>
                            <p className="text-red-500 text-sm mt-1">{formik.errors.message}</p>
                        </div>
                    )}
                </div>

                  <div className={` ${style.form_controls} ${style.form_controls_cap} scale-[0.85] origin-top-left sm:scale-100   pb-6`}>
                    <ReCAPTCHA
                        sitekey={process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY!}

                        onChange={(token: any) => {
                            setCaptchaToken(token);
                            formik.setFieldValue('captchaToken', token);
                        }}
                    />
                    {formik.touched.captchaToken && formik.errors.captchaToken && (
                        <div className={style.error_wrapper}>
                            <p className="text-red-500 text-sm mt-1">{formik.errors.captchaToken}</p>
                        </div>
                    )}
                </div>

                <div className="btn_wrapper pt-3">
                    {/* Submit Button */}
                    <Button
                        type="submit"
                        className={`w-full ${style.form_button}`}
                        disabled={loading}
                    >
                        {loading ? "Submitting..." : "Submit"}
                    </Button>
                </div>


            </form>

        </div>
    );
}
