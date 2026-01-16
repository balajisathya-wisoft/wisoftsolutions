import React from 'react'
import './PlayButtonIcon.css'

interface PlayButtonIconProps {
  size?: number;
  hovered?: boolean;
}

export const PlayButtonIcon = ({ size = 40, hovered = false }: PlayButtonIconProps) => {
  const triangleSize = size * 0.4;

  

  return (
    <div  className={`play-icon-wrapper ${hovered ? "hovered" : ""}`} style={{ width: size, height: size }}>
      <svg
        width={triangleSize}
        height={triangleSize}
        viewBox="0 0 24 24"
        xmlns="http://www.w3.org/2000/svg"
        className="play-icon"
      >
        <polygon points="6,4 20,12 6,20" />
      </svg>
    </div>
  )
}
