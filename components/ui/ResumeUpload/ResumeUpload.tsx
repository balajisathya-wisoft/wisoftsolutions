import * as React from "react";
import { cn } from "@/lib/utils";
import style from "./resumeUpload.module.css"; // Assuming you have a CSS module for styles

export interface ResumeUploadProps extends React.InputHTMLAttributes<HTMLInputElement> {
    label?: string;
    onChange: void | any;
    fileName?: string;
}

const ResumeUpload = React.forwardRef<HTMLInputElement, ResumeUploadProps>(
    ({ className, label, fileName, onChange, ...props }, ref) => {

        return (
            <div className="flex items-center gap-3">
                <label
                    htmlFor="resume-upload"
                    className={`cursor-pointer rounded-md bg-white px-4 py-2  text-black transition-colors ${style.upload_button}`}    
                >
                    {label}
                </label>
                <span className={`text-sm text-gray-600 truncate max-w-[200px] ${style.fileName}`}>{fileName}</span>

                <input
                    id="resume-upload"
                    type="file"
                    accept=".pdf,.doc,.docx"
                    ref={ref}
                    onChange={onChange}
                    className={cn("hidden", className)}
                    {...props}
                />
            </div>
        );
    }
);

ResumeUpload.displayName = "ResumeUpload";

export { ResumeUpload };
