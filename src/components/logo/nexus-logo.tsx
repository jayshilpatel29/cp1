"use client";

import React from "react";

interface NexusLogoProps {
  size?: "sm" | "md" | "lg" | "xl";
  showText?: boolean;
  animated?: boolean;
  className?: string;
}

const sizeMap = {
  sm: { icon: 28, text: "text-lg" },
  md: { icon: 36, text: "text-xl" },
  lg: { icon: 48, text: "text-2xl" },
  xl: { icon: 64, text: "text-4xl" },
};

/**
 * Nexus Logo — combines the letter N with infinity/connection motifs.
 * Features a gradient from Rose Pink → Lavender with a glass effect.
 */
export function NexusLogo({
  size = "md",
  showText = true,
  animated = false,
  className = "",
}: NexusLogoProps) {
  const { icon: iconSize, text: textSize } = sizeMap[size];

  return (
    <div className={`flex items-center gap-2.5 ${className}`}>
      {/* Logo Icon */}
      <div
        className={`relative ${animated ? "animate-[float_3s_ease-in-out_infinite]" : ""}`}
        style={{ width: iconSize, height: iconSize }}
      >
        <svg
          viewBox="0 0 64 64"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          width={iconSize}
          height={iconSize}
        >
          <defs>
            {/* Main gradient: Rose → Lavender */}
            <linearGradient id="nexus-grad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#F48FB1" />
              <stop offset="50%" stopColor="#D8B4FE" />
              <stop offset="100%" stopColor="#FFDAB9" />
            </linearGradient>
            {/* Glass overlay gradient */}
            <linearGradient id="nexus-glass" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="white" stopOpacity="0.5" />
              <stop offset="100%" stopColor="white" stopOpacity="0" />
            </linearGradient>
            {/* Shadow filter */}
            <filter id="nexus-shadow" x="-20%" y="-20%" width="140%" height="140%">
              <feDropShadow dx="0" dy="2" stdDeviation="4" floodColor="#F48FB1" floodOpacity="0.3" />
            </filter>
          </defs>

          {/* Background circle with gradient */}
          <circle cx="32" cy="32" r="30" fill="url(#nexus-grad)" filter="url(#nexus-shadow)" />

          {/* Glass shine overlay */}
          <ellipse cx="32" cy="22" rx="22" ry="16" fill="url(#nexus-glass)" opacity="0.6" />

          {/* Letter N — stylized with connection lines */}
          <g transform="translate(16, 16)" stroke="white" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" fill="none">
            {/* Left vertical */}
            <line x1="4" y1="28" x2="4" y2="4" />
            {/* Diagonal connection */}
            <line x1="4" y1="4" x2="28" y2="28" />
            {/* Right vertical */}
            <line x1="28" y1="28" x2="28" y2="4" />
          </g>

          {/* Infinity loop accent at bottom right */}
          <g transform="translate(38, 40) scale(0.5)">
            <path
              d="M12 16c-4.4 0-8-3.1-8-7s3.6-7 8-7c6 0 8 7 14 7 4.4 0 8-3.1 8-7s-3.6-7-8-7c-6 0-8 7-14 7z"
              stroke="white"
              strokeWidth="2.5"
              fill="none"
              opacity="0.8"
              strokeLinecap="round"
            />
          </g>

          {/* Small connection dots */}
          <circle cx="20" cy="20" r="2" fill="white" opacity="0.8" />
          <circle cx="44" cy="44" r="2" fill="white" opacity="0.8" />
        </svg>
      </div>

      {/* Logo Text */}
      {showText && (
        <span
          className={`font-heading font-bold tracking-tight ${textSize} gradient-text`}
        >
          Nexus
        </span>
      )}
    </div>
  );
}
