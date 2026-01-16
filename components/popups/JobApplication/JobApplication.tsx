"use client";

import { FormBox } from "@/components/forms/JobApply/FormBox";
import * as Dialog from "@radix-ui/react-dialog";
import { X } from "lucide-react";
import style from "./jobApplication.module.css"; // Assuming you have a CSS module for styles

interface JobApplicationProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    position: string;
}

export default function JobApplication({ open, onOpenChange,position }: JobApplicationProps) {

    return (
        <Dialog.Root open={open} onOpenChange={onOpenChange}>
            <Dialog.Portal>
                <Dialog.Overlay className="fixed inset-0 bg-black/70 z-40" />
                <Dialog.Content className="fixed z-50 inset-0 flex items-center justify-center p-4">
                    <div className="relative w-[100%] md:w-[80%] xl:w-[30%]   rounded-xl overflow-hidden shadow-xl bg-gray">

                        <Dialog.Close className="absolute z-[1000] top-3 right-3 text-white hover:text-gray-300 cursor-pointer">
                            <X className="w-6 h-6" />
                        </Dialog.Close>
                        <div className="wrapper w-full h-full  text-white">


                           <FormBox title={"Apply Now"} position={position} />

                        </div>
                    </div>
                </Dialog.Content>
            </Dialog.Portal>
        </Dialog.Root>
    );
}
