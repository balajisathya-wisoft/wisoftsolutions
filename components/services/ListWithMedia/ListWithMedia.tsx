import Image from "next/image";
import style from "./ListWithMedia.module.css";

type Media = {
    data?: {
        attributes?: {
            url: string;
            alternativeText?: string;
        };
    };
};

type ExpertiseItem = {
    id: number;
    Label: string;
    Image: Media;
};

export type Objects = {
    id: number;
    mainTitle: string;
    ExpertiseGrid: ExpertiseItem[];
};

export type ListWithMediaProps = {
    data: Objects;
    className?: string;
};

export default function ListWithMedia({ data, className = "" }: ListWithMediaProps) {
    return (
        <section className={`w-full ${className} ${style.wrapper}`}>
            <div className="xl:max-w-6xl 2xl:max-w-7xl mx-auto px-4 py-10  xl:py-10">
                <div className="mb-8 sm:mb-10">
                    <h2 className="text-2xl sm:text-3xl font-semibold text-white">
                        {data.mainTitle}
                    </h2>
                </div>
                <div className="grid grid-cols-2  md:cols-2 xl:grid-cols-4 gap-4 md:gap-14 xl:gap-6">
                    {data.ExpertiseGrid?.map((item) => (
                        <div key={item.id} className="flex flex-col items-center text-center gap-0 md:gap-4 xl:gap-0">
                            {/* Card */}
                            <div className="flex items-center justify-center w-full h-20  bg-[#0E0E1B]  rounded-lg ">
                                {item.Image?.data?.attributes?.url && (
                                    <Image
                                        src={`${process.env.NEXT_PUBLIC_STRAPI_API_BASE}${item.Image.data.attributes.url}`}
                                        alt={item.Image.data.attributes.alternativeText || item.Label}
                                        width={120}
                                        height={60}
                                        unoptimized={true}
                                        className={`${style.tech_logo} object-contain`}
                                    />
                                )}
                            </div>
                            <div className={`${style.label_wrapper} text-start`}>
                                <p className="mt-2 text-sm sm:text-base text-start font-medium text-neutral-800">
                                    {item.Label}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
