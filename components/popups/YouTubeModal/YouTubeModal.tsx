"use client";

import * as Dialog from "@radix-ui/react-dialog";
import { X } from "lucide-react";

interface YouTubeModalProps {
    videoId: any;
    open: boolean;
    onOpenChange: (open: boolean) => void;
}

export default function YouTubeModal({ videoId, open, onOpenChange }: YouTubeModalProps) {

    return (
        <Dialog.Root open={open} onOpenChange={onOpenChange}>
            <Dialog.Portal>
                <Dialog.Overlay className="fixed inset-0 bg-black/70 z-40" />
                <Dialog.Content className="fixed z-50 inset-0 flex items-center justify-center p-4">
                    <div className="relative w-full max-w-3xl aspect-video rounded-xl overflow-hidden shadow-xl bg-black">
                        <iframe
                            src={`https://www.youtube.com/embed/${videoId}?autoplay=1`}
                            title="YouTube video"
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                            allowFullScreen
                            className="w-full h-full"
                        />
                        <Dialog.Close className="absolute top-3 right-3 text-white hover:text-gray-300 cursor-pointer">
                            <X className="w-6 h-6" />
                        </Dialog.Close>
                    </div>
                </Dialog.Content>
            </Dialog.Portal>
        </Dialog.Root>
    );
}
