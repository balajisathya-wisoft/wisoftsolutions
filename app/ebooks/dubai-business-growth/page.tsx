"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import axios from "axios";
import { useFormik, FormikHelpers } from "formik";
import * as Yup from "yup";
import styles from "./ExpandingToDubai.module.css";



// ✅ Define TypeScript Interface
interface FormValues {
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
    company: string;
}

export default function ExpandingToDubai(): JSX.Element {
    const [zohoAccessToken, setZohoAccessToken] = useState<string>("");
    const [successMessage, setSuccessMessage] = useState<string>("");

    // ✅ Fetch Zoho Access Token
    useEffect(() => {
        const fetchToken = async () => {
            try {
                const res = await axios.get(
                    "https://api.wisofttechnologies.com/zoho/zoho-api.php?action=get_zoho_access_token"
                );
                setZohoAccessToken(res.data.access_token);
            } catch (err) {
                console.error("Error fetching Zoho token:", err);
            }
        };
        fetchToken();
    }, []);

    // ✅ Smooth scroll to form section
    const scrollToDownload = (): void => {
        const el = document.getElementById("download");
        if (el) el.scrollIntoView({ behavior: "smooth" });
    };

    // ✅ Form validation schema
    const validationSchema = Yup.object({
        firstName: Yup.string().required("First Name is required"),
        lastName: Yup.string().required("Last Name is required"),
        email: Yup.string()
            .email("Invalid email address")
            .required("Email is required"),
        phone: Yup.string()
            .matches(/^\+?\d{6,15}$/, "Phone number must be valid")
            .required("Phone number is required"),
        company: Yup.string().required("Company Name is required"),
    });

    // ✅ Form submit handler
    const handleSubmit = async (
        values: FormValues,
        { resetForm }: FormikHelpers<FormValues>
    ): Promise<void> => {
        try {
            const formData = new FormData();
            Object.entries(values).forEach(([key, value]) =>
                formData.append(key, value)
            );
            formData.append("zohoAccessToken", zohoAccessToken);

            await axios.post(
                "https://api.wisofttechnologies.com/zoho/zoho-api.php?action=submit_ebook",
                formData
            );

            setSuccessMessage("Thank you for your submission!");
            resetForm();
            downloadPDF("/Dubai Business Growth Blueprint 2026 .pdf");

            setTimeout(() => setSuccessMessage(""), 4000);
        } catch (error) {
            console.error("Form submission failed:", error);
            alert("Failed to submit. Please try again later.");
        }
    };

    // ✅ Download the PDF file after form submission
    const downloadPDF = (path: string): void => {
        const link = document.createElement("a");
        link.href = path;
        link.download = path.split("/").pop() || "ebook.pdf";
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    };

    // ✅ Initialize Formik
    const formik = useFormik<FormValues>({
        initialValues: {
            firstName: "",
            lastName: "",
            email: "",
            phone: "",
            company: "",
        },
        validationSchema,
        onSubmit: handleSubmit,
    });

    const highlights: string[] = [
        "2025–2026 UAE & Dubai Economic Outlook",
        "High-Potential Growth Sectors",
        "Startup & SME Ecosystem Insights",
        "Emerging Trends for 2026",
        "Consumer Behaviour Insights",
        "Real-World Success Stories",
        "Actionable Growth Checklists",
    ];

    const capitalise = (sentence: string) => {
      
        if (typeof sentence !== 'string' || sentence.length === 0) {
            return sentence;
        }

        const words = sentence.split(' '); 

        const capitalizedWords = words.map(word => {
            if (word.length === 0) {
                return ''; 
            }
            return word.charAt(0).toUpperCase() + word.slice(1); 
        });

        return capitalizedWords.join(' '); 
    }

    return (
        <>

            <section className={`${styles.banner} flex flex-col md:flex-row items-center`}>
                <div className="container mx-auto grid md:grid-cols-2 gap-10 px-6">
                    <div className={styles.bannerContent}>
                        <h1 className={styles.bannerTitle}>
                            Thinking of Expanding to Dubai? Don’t Start Without This Blueprint.
                        </h1>
                        <p className={styles.bannerDescription}>
                            Everything you need to know to enter, scale, and succeed in the UAE — forecasts,
                            incentives, startup support, and real success stories.
                        </p>
                        <button
                            onClick={scrollToDownload}
                            className={styles.ctaButton}
                        >
                            Get My Free Blueprint
                        </button>
                    </div>

                    <div className="rounded-3xl overflow-hidden shadow-lg">
                        <Image
                            src="/images/ebooks/Lead-gen-banner-1.webp"
                            alt="Ebook Banner"
                            width={800}
                            height={600}
                            className="w-full h-auto"
                        />
                    </div>
                </div>
            </section>


            <section className={styles.featuresSection}>
                <div className="container mx-auto px-6">
                    <h2 className={styles.featuresTitle}>What You’ll Get Inside</h2>

                    <div className="grid xl:grid-cols-2 gap-10 items-center">
                        <div className="rounded-3xl overflow-hidden shadow-lg">
                            <Image
                                src="/images/ebooks/Lead-gen-banner-2.webp"
                                alt="Ebook Visual"
                                width={800}
                                height={600}
                                className="w-full h-auto"
                            />
                        </div>

                        <ul className={styles.featuresList}>
                            {highlights.map((item, index) => (
                                <li key={index} className={styles.featureItem}>
                                    <Image
                                        src="/images/ebooks/icon/tick.png"
                                        alt="Tick Icon"
                                        width={28}
                                        height={28}
                                    />
                                    <span className={styles.featureText}>{item}</span>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </section>


            <section id="download" className={styles.footerSection}>
                <div className="container mx-auto grid md:grid-cols-2 gap-10 px-6 items-center">
                    <div>
                        <Image
                            src="/images/ebooks/cartoon.webp"
                            alt="Ebook Illustration"
                            width={700}
                            height={600}
                            className={styles.footerImage}
                        />
                        <h3 className={styles.footerTitle}>
                            Dubai is more than a market — it’s a growth engine. Don’t just enter, thrive.
                        </h3>
                    </div>

                    <div className={styles.contactBox}>
                        <h4 className={styles.formTitle}>Have any questions?</h4>

                        <form onSubmit={formik.handleSubmit}>
                            {(
                                [
                                    "firstName",
                                    "lastName",
                                    "email",
                                    "phone",
                                    "company",
                                ] as (keyof FormValues)[]
                            ).map((field) => (
                                <div className={styles.input_wrapper} key={field}>
                                    <input
                                        type={
                                            field === "email"
                                                ? "email"
                                                : field === "phone"
                                                    ? "tel"
                                                    : "text"
                                        }
                                        placeholder={`Enter ${capitalise(field.replace(/([A-Z])/g, " $1"))}`}
                                        {...formik.getFieldProps(field)}
                                        className={`${styles.formControl} ${formik.touched[field] && formik.errors[field]
                                            ? "border-red-500 border-2"
                                            : ""
                                            }`}
                                    />
                                    {formik.touched[field] && formik.errors[field] && (
                                        <p className={styles.errorText}>
                                            {formik.errors[field]}
                                        </p>
                                    )}
                                </div>
                            ))}

                            <button type="submit" className={`${styles.submitButton} cursor-pointer`}>
                                Get My Free Blueprint Now
                            </button>
                        </form>

                        {successMessage && (
                            <div className={styles.successMessage}>
                                {successMessage}
                            </div>
                        )}
                    </div>
                </div>
            </section>
        </>
    );
}
