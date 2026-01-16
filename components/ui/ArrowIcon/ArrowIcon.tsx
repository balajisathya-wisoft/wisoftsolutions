import React from "react";

interface ArrowIconProps {
  direction?: "left" | "right";
  color?: string;
  backgroundColor?: string;
  size?: number;
}

const ArrowIcon: React.FC<ArrowIconProps> = ({
  direction = "right",
  color = "#ffffff",
  backgroundColor = "#008BCE",
  size = 32,
}) => {
  const isRight = direction === "right";

  const pathD = isRight
    ? "M15.1665 12L19.1665 16L15.1665 20" // ➡
    : "M17.8335 20L13.8335 16L17.8335 12"; // ⬅

  return (
    <svg
      width={size + 1}
      height={size}
      viewBox="0 0 33 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <rect
        width={size}
        height={size}
        transform="translate(0.5)"
        fill={backgroundColor}
      />
      <path
        d={pathD}
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
};

export default ArrowIcon;
