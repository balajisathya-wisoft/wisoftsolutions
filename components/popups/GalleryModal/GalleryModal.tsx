'use client';

import React, { useState, ReactElement } from 'react';
import Lightbox from 'yet-another-react-lightbox';
import 'yet-another-react-lightbox/styles.css';

interface Slide {
    src: string;
    [key: string]: any; // optional extras like title
}

interface GalleryPopupProps {
    slides: any;
    open: boolean;
    setOpen: (open: boolean) => void;
}

export default function GalleryPopup({  slides,open,setOpen }: GalleryPopupProps) {

    return (
        <>
            <Lightbox open={open} carousel={{ finite: true }} close={() =>{setOpen(false)}} slides={slides} />
        </>
    );
}
