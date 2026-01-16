import React from 'react';
import style from './CopyLinkButton.module.css';

interface CopyLinkButtonProps {
    url: string;
    close?: () => void; // optional callback function
}

const CopyLinkButton: React.FC<CopyLinkButtonProps> = ({ url, close }) => {

    const [copied, setCopied] = React.useState(false);

    React.useEffect(() => {
        let timer: NodeJS.Timeout;
        if (copied) {
            timer = setTimeout(() => {
                setCopied(false);

            }, 2000);
        }
        return () => clearTimeout(timer);
    }, [copied]);


    const fallbackCopyToClipboard = (text: string) => {
        try {
            const textArea = document.createElement('textarea');
            textArea.value = text;
            textArea.style.position = 'fixed';
            textArea.style.opacity = '0';
            document.body.appendChild(textArea);
            textArea.focus();
            textArea.select();

            const successful = document.execCommand('copy');
            if (successful) setCopied(true);
            if (close) close();

            // Safe removal
            if (textArea.parentNode) {
                textArea.parentNode.removeChild(textArea);
            }
        } catch (err) {
            console.error('Fallback copy failed:', err);
        }
    };

    const copyToClipboard = (e: React.MouseEvent) => {
        e.stopPropagation();
        e.preventDefault();

        if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
            navigator.clipboard.writeText(url)
                .then(() => {
                    setCopied(true);
                    if (close) close();
                })
                .catch(err => {
                    console.warn('Clipboard writeText failed, falling back:', err);
                    fallbackCopyToClipboard(url);
                });
        } else {
            fallbackCopyToClipboard(url);
        }
    };

    return (
        <button
            aria-label="Copy Link"
            onClick={copyToClipboard}
            style={{
                backgroundColor: 'transparent',
                border: 'none',
                padding: '0px',
                font: 'inherit',
                color: 'inherit',
                cursor: 'pointer',
            }}
            className={style.wrapper}
        >
            <span>
                <svg
                    className={style.icon_image}
                    width="12"
                    height="12"
                    viewBox="0 0 884 1024"
                    xmlns="http://www.w3.org/2000/svg"
                    style={{ display: 'inline-block', verticalAlign: 'middle' }}
                >
                    <path
                        d="M651.62 0h-558.525c-51.352 0.157-92.938 41.743-93.095 93.080l-0 0.015v651.62h93.095v-651.62h558.525zM791.239 186.19h-511.954c-51.352 0.157-92.938 41.743-93.095 93.080l-0 0.015v651.62c0.157 51.352 41.743 92.938 93.080 93.095l0.015 0h511.954c51.391-0.104 93.030-41.711 93.187-93.080l0-0.015v-651.62c-0.157-51.384-41.796-92.991-93.177-93.095l-0.010-0zM791.239 930.905h-511.954v-651.62h511.954z"

                    />
                </svg>
            </span>
            <span> {copied == true ? "Copied" : "Copy Link"} </span>
        </button>
    );
};

export default CopyLinkButton;
