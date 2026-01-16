import React from 'react';
import style from './LinkedInShareButton.module.css';


interface LinkedInShareButtonProps {
    url: string;
}
const LinkedInShareButton: React.FC<LinkedInShareButtonProps> = ({ url }) => {

    const handleShare = () => {
    const shareUrl = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`;
    window.open(shareUrl, '_blank', 'noopener,noreferrer');
  };

  return (
    <button
      aria-label="linkedin"
      className={style.wrapper}
      onClick={handleShare}
      style={{
        backgroundColor: 'transparent',
        border: 'none',
        padding: '0px',
        font: 'inherit',
        color: 'inherit',
        cursor: 'pointer',
      }}
     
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
            d="M311.808 236.224c-0.344 41.499-34.066 75.008-75.614 75.008-41.762 0-75.616-33.854-75.616-75.616s33.854-75.616 75.616-75.616c0.010 0 0.021 0 0.031 0l-0.002-0c41.749 0.017 75.586 33.865 75.586 75.616 0 0.214-0.001 0.427-0.003 0.641l0-0.033zM312.416 373.408h-152.416v487.808h152.448zM555.616 373.408h-151.296v487.808h151.488v-256c0-142.368 183.808-154.016 183.808 0v256h152.064v-308.864c0-240.256-272-231.488-336-113.216z"
    
          />
        </svg>
      </span>
      <span>LinkedIn</span>
    </button>
  );
};

export default LinkedInShareButton;
