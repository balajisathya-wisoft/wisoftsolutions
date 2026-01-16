'use client';

import * as Dialog from '@radix-ui/react-dialog';
import { X } from 'lucide-react';
import { PlayButtonIcon } from './PlayButtonIcon/PlayButtonIcon';

interface VideoModalProps {
  url: string;
}

export function VideoModal({ url }: VideoModalProps) {

  return (
    <Dialog.Root>
      <Dialog.Trigger asChild>
       
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 bg-black/50 z-50" />
        <Dialog.Content className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-black rounded-md p-0 z-50 w-full max-w-2xl h-[400px] overflow-hidden ">
          <iframe
          
            src={url}
            title="YouTube video player"
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
            className="w-full h-full"
          ></iframe>
          <Dialog.Close className="absolute top-3 right-3 text-white">
            <X size={20} />
          </Dialog.Close>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
