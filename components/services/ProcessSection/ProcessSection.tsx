import Image from "next/image";
import style from "./ProcessSection.module.css";

type Media = {
    data?: {
        attributes?: {
            url: string;
            alternativeText?: string;
        };
    };
};

type Step = {
    id: number;
    Label: string;
};

export type ProcessSectionType = {
    id: number;
    mainTitle: string;
    ProcessSteps: Step[];
    FeaturedImage: Media;
};

export default function ProcessSection({ data, className = "" }: { data: ProcessSectionType; className?: string }) {
    return (
        <section className={`${style.wrapper} w-full py-20  md:py-10 xl:py-10 ${className}`}>
            <div className="xl:max-w-6xl 2xl:max-w-7xl mx-auto px-4 sm:px-6 lg:px-4">

                <div className="mb-8 sm:mb-10">
                    <h2 className={style.main_title}>
                        {data.mainTitle}
                    </h2>
                </div>

                <div className="grid grid-cols-1 gap-8 lg:grid-cols-2 lg:gap-10 items-center">

                    <div className="list_wrapper h-full">
                        <ol className="flex flex-col h-full space-y-4">
                            {data.ProcessSteps?.map((item) => (
                                <li
                                    key={item.id}
                                    className="flex flex-1 items-center gap-3 rounded-lg border border-neutral-700 bg-neutral-800 px-8 py-6 text-white"
                                >
                                    <span className="flex h-6 w-6 items-center justify-center rounded-full bg-blue-500">
                                        <svg
                                            xmlns="http://www.w3.org/2000/svg"
                                            viewBox="0 0 24 24"
                                            fill="none"
                                            stroke="white"
                                            strokeWidth="2"
                                            className="h-4 w-4"
                                        >
                                            <path d="M5 13l4 4L19 7" />
                                        </svg>
                                    </span>

                                    <span className="text-sm sm:text-base">{item.Label}</span>
                                </li>
                            ))}
                        </ol>
                    </div>


                    {data?.FeaturedImage?.data?.attributes?.url && (
                        <div className="relative rounded-2xl overflow-hidden">
                            <Image
                                src={`${process.env.NEXT_PUBLIC_STRAPI_API_BASE}${data.FeaturedImage.data.attributes.url}`}
                                alt={data.FeaturedImage.data.attributes.alternativeText || "Process image"}
                                width={600}
                                height={400}
                                className="object-cover w-full h-auto rounded-xl"
                            />
                        </div>
                    )}
                </div>
            </div>
        </section>
    );
}
