"use client";
declare global {
    interface Window {
        $zoho?: {
            salesiq?: {
                floatwindow: {
                    visible: (state: string) => void;
                    open: () => void;
                };
            };
        };
    }
}

import { Phone, Send, MessageCircle } from "lucide-react";
import styles from "./FloatingButtons.module.css";

export default function FloatingButtons() {

    const openZohoChat = () => {

        try {
            if (typeof window !== "undefined" && window.$zoho?.salesiq) {
                window.$zoho.salesiq.floatwindow.visible("show");
                window.$zoho.salesiq.floatwindow.open();
            } else {
                console.warn("Zoho SalesIQ is not ready.");
            }

        } catch (error) {
            console.warn("Zoho SalesIQ has some issues.");
        }

    };

    return (
        <div className={styles.floatingContainer}>
            <a href="tel:+97143210710" aria-label="Call us" className={styles.fab}>
                <Phone size={20} />
            </a>
            <a href="/contact" aria-label="Contact us" className={styles.fab}>
                <Send size={20} />
            </a>
            <button aria-label="Open chat"  onClick={openZohoChat} className={`${styles.fab} cursor-pointer`}>
                <MessageCircle size={20} />
            </button>
        </div>
    );
}
