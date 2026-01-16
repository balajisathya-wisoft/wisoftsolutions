"use client";

import Image from "next/image";
import styles from "./CircularTextLogo.module.css";

interface CircularTextLogoProps {
  text: string;
  imageSrc: string;
  size?: number;
}

export default function CircularTextLogo({
  text,
  imageSrc,
  size = 400,
}: CircularTextLogoProps) {
  const radius = size / 2 - 20;
  const circumference = 2 * Math.PI * radius;

  return (
    <div className={styles.container} style={{ width: size, height: size }}>
      <svg
        viewBox={`0 0 ${size} ${size}`}
        width={size}
        height={size}
        className={styles.spinText}
      >
        <defs>
          <path
            id="circlePath"
            d={`
              M ${size / 2},${size / 2}
              m -${radius},0
              a ${radius},${radius} 0 1,1 ${radius * 2},0
              a ${radius},${radius} 0 1,1 -${radius * 2},0
            `}
            fill="none"
          />
        </defs>
        <text
          textLength={circumference}
          style={{
            fontSize: "20px",
            fill: "white",
            fontWeight: "bold",
            letterSpacing: "2px",
            textTransform: "uppercase",
          }}
        >
          <textPath href="#circlePath" startOffset="0">
            {text}
          </textPath>
        </text>
      </svg>

      <Image
        src={imageSrc}
        alt="Logo"
        width={size * 0.7}
        height={size * 0.7}
        className={styles.logo}
      />
    </div>
  );
}
