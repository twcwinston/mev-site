"use client";

import Image from "next/image";

interface LogoProps {
  className?: string;
  variant?: "light" | "dark";
  height?: number;
}

/**
 * MEV Horizontal Logo Lockup
 * Uses the actual brand logo image, cropped to show only the relevant variant.
 * The source image has white-on-black (top half) and black-on-white (bottom half).
 */
export function MEVFullLogo({
  className = "",
  variant = "light",
  height = 32,
}: LogoProps) {
  return (
    <div
      className={`relative overflow-hidden ${className}`}
      style={{ height }}
    >
      {/* 
        The image has two logo versions stacked vertically:
        - Top half: white logo on black (use variant="light" for dark backgrounds)
        - Bottom half: black logo on white (use variant="dark" for light backgrounds)
        We crop by using object-position to show only the needed half.
      */}
      <Image
        src="/images/mev-logo-horizontal.png"
        alt="MEV - Mango Electric Vehicles"
        width={height * 5}
        height={height * 2}
        className="object-contain"
        style={{
          height: height * 2,
          width: "auto",
          objectPosition: variant === "light" ? "center top" : "center bottom",
          marginTop: variant === "dark" ? -height : 0,
        }}
        priority
      />
    </div>
  );
}

/* SVG fallbacks kept for any components still referencing them */

interface LogoIconProps {
  className?: string;
  color?: string;
  size?: number;
}

export function MEVLogoIconRefined({
  className = "",
  color = "currentColor",
  size = 40,
}: LogoIconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 200 200"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="MEV logo icon"
    >
      <path
        d="M 100 20 A 80 80 0 0 1 180 100 A 80 80 0 0 1 140 163"
        stroke={color}
        strokeWidth="32"
        strokeLinecap="round"
        fill="none"
      />
      <path
        d="M 100 180 A 80 80 0 0 1 20 100 A 80 80 0 0 1 60 37"
        stroke={color}
        strokeWidth="32"
        strokeLinecap="round"
        fill="none"
      />
    </svg>
  );
}
