import { cn } from "@/lib/utils";

import style from "./floating-label.module.css";

type FloatingLabelProps = {
  text: string;
  bgColor?: string;     // e.g. "#E6007A"
  textColor?: string;   // e.g. "#ffffff"
  rotate?: string;      // e.g. "-12deg"
  className?: string;
  animate?: boolean;
};

export function FloatingLabel({
  text,
  bgColor = "#E6007A",
  textColor = "#ffffff",
  rotate = "0deg",
  className = "",
  animate = true,
}: FloatingLabelProps) {
  return (
    <div
      className={cn(
        "inline-block px-6 py-2 text-sm font-light rounded absolute z-10",
        animate && style.animate_float,
        className
      )}
      style={{
        backgroundColor: bgColor,
        color: textColor,
        transform: `rotate(${rotate})`,
      }}
    >
      {text}
    </div>
  );
}
