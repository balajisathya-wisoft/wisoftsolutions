import React from 'react';
import style from './FacebookShareButton.module.css';

interface FacebookShareButtonProps {
    url: string;
}
const FacebookShareButton: React.FC<FacebookShareButtonProps> = ({ url }) => {

    const handleShare = () => {
        const shareUrl = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`;
        window.open(shareUrl, '_blank', 'noopener,noreferrer');
    };

    return (
        <button
            aria-label="facebook"
            style={{
                backgroundColor: 'transparent',
                border: 'none',
                padding: '0px',
                font: 'inherit',
                color: 'inherit',
                cursor: 'pointer',
            }}
            onClick={handleShare}
            className={`${style.wrapper}`}
        >
            <span>
                <svg
                    className={style.icon_image}
                    width="15"
                    height="15"
                    viewBox="0 0 1024 1024"
                    xmlns="http://www.w3.org/2000/svg"
                    style={{ display: 'inline-block', verticalAlign: 'middle' }}
                >
                    <path
                        d="M674.656 260.96c-19.569-6.021-42.097-9.646-65.42-9.982l-0.18-0.002c-26.656 0-84.064 16.96-84.064 49.888v78.848h136.32v132.544h-136.32v366.336h-137.344v-366.336h-67.648v-132.544h67.648v-66.848c0-100.8 47.168-184.608 160.928-184.608 5.067-0.165 11.025-0.259 17.005-0.259 45.981 0 90.665 5.554 133.417 16.028l-3.83-0.793z"
                    />
                </svg>
            </span>
            <span>Facebook</span>
        </button>
    );
};

export default FacebookShareButton;
