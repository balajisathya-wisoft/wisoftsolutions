"use client";

import React, { useState } from "react";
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
import { getAttributionForSubmit, identifyVisitorToSalesIQ } from "@/lib/salesiq";
import { ResumeUpload } from "@/components/ui/ResumeUpload/ResumeUpload";


export function FormBox({ title,position }: { title: string,position?:string }) {
    const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5MB

    const validFileExtensions = {
        resume: ["pdf", "doc", "docx"],
    };

    function isValidFileType(fileName: string, fileType: keyof typeof validFileExtensions): boolean {
        return (
            !!fileName &&
            validFileExtensions[fileType].includes(fileName.split(".").pop()!.toLowerCase())
        );
    }

    const router = useRouter();
    const [loading, setLoading] = useState(false);
    const attribution = getAttributionForSubmit();
    const [resume, setResume] = React.useState<File | null>(null);
    const [fileName, setFileName] = React.useState("No file chosen");


    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files.length > 0) {
            const file = e.target.files[0];
            setResume(file);
            setFileName(file.name);
            formik.setFieldValue("resume", file);
        } else {
            setFileName("No file chosen");
            formik.setFieldValue("resume", null);
        }
    };

    const formik = useFormik({
        initialValues: {
            fname: "",
            lname: "",
            email: "",
            phone: "",
            message: "",
            resume: null,
        },
        validationSchema: Yup.object({
            fname: Yup.string().required("First Name is required"),
            lname: Yup.string().required("Last Name is required"),
            email: Yup.string().email("Invalid email").required("Email is required"),
            phone: Yup.string()
                .required("Phone is required")
                .test("len", "Phone number must be between 10 and 15 digits", (value) => {
                    if (!value) return false;
                    const digitsOnly = value.replace(/\D/g, "");
                    return digitsOnly.length >= 10 && digitsOnly.length <= 15;
                }),
            message: Yup.string().required("Cover Letter is required"),
            resume: Yup.mixed()
                .required("Resume is required")
                .test("is-valid-type", "Invalid file type (PDF, DOC, or DOCX only)", (value:any) =>
                    value ? isValidFileType(value.name, "resume") : false
                )
                .test("is-valid-size", "Max allowed size is 5MB", (value:any) =>
                    value ? value.size <= MAX_FILE_SIZE : false
                ),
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

                // Step 2: Upload the resume file to Strapi
                let uploadedFileId: number | null = null;

                if (values.resume) {
                    const formData = new FormData();
                    formData.append("files", values.resume);

                    const uploadResponse = await fetch(`${API_BASE_URL}/api/upload`, {
                        method: "POST",
                        headers: {
                            Authorization: `Bearer ${STRAPI_LEAD_API_TOKEN}`,
                        },
                        body: formData,
                    });

                    const uploadData = await uploadResponse.json();

                    if (Array.isArray(uploadData) && uploadData.length > 0) {
                        uploadedFileId = uploadData[0].id;
                    } else {
                        throw new Error("File upload failed");
                    }
                }

                const payload = {
                    data: {
                        name: `${values.fname} ${values.lname}`,
                        email: values.email,
                        Phone: values.phone,
                        CoverLetter: values.message,
                        Resume: uploadedFileId,
                        WebsiteOrigin: "India",
                        PositionAppliedFor: position || "",
                        utm_source: attribution.utm_source,
                        utm_medium: attribution.utm_medium,
                        utm_campaign: attribution.utm_campaign,
                        utm_term: attribution.utm_term,
                        utm_content: attribution.utm_content,
                        gclid: attribution.gclid,
                        referrer: attribution.referrer,
                    },
                };

                // Make the API call to send the form data to Strapi
                const response = await fetch(
                    `${API_BASE_URL}/api/job-applications`,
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
                        country={'in'} // Default to UAE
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
                {/* Message */}
                <div className={` ${style.form_controls} pb-6`}>

                    <ResumeUpload label="Upload Resume" fileName={fileName} onChange={handleFileChange} />
                    {formik.touched.resume && formik.errors.resume && (
                        <div className={style.error_wrapper}>
                            <p className="text-red-500 text-sm mt-1">{formik.errors.resume}</p>
                        </div>
                    )}
                </div>

                {/* Message */}
                <div className={` ${style.form_controls} pb-6`}>
                    <Textarea
                        id="message"
                        name="message"
                        placeholder="Cover Letter"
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
