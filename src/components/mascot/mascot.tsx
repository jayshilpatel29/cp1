"use client";

import React from "react";
import { motion } from "framer-motion";

type MascotExpression = "happy" | "thinking" | "waving" | "sleeping" | "excited";

interface NexusMascotProps {
  expression?: MascotExpression;
  size?: "sm" | "md" | "lg" | "xl";
  animated?: boolean;
  className?: string;
}

const sizeValues = { sm: 80, md: 120, lg: 180, xl: 260 };

/**
 * Nexus Mascot — a cute, friendly robot companion.
 * White body, soft pink highlights, lavender glow, expressive eyes.
 * Inspired by Baymax, Wall-E, and EVE.
 */
export function NexusMascot({
  expression = "happy",
  size = "md",
  animated = true,
  className = "",
}: NexusMascotProps) {
  const s = sizeValues[size];
  const Wrapper = animated ? motion.div : "div";
  const wrapperProps = animated
    ? {
        animate: { y: [0, -8, 0] },
        transition: { duration: 3, ease: "easeInOut", repeat: Infinity },
      }
    : {};

  return (
    <Wrapper
      {...(wrapperProps as Record<string, unknown>)}
      className={`inline-flex ${className}`}
      style={{ width: s, height: s }}
    >
      <svg
        viewBox="0 0 200 200"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        width={s}
        height={s}
      >
        <defs>
          {/* Body gradient */}
          <radialGradient id="mascot-body" cx="50%" cy="40%" r="55%">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="100%" stopColor="#F5F0F0" />
          </radialGradient>
          {/* Pink highlight */}
          <radialGradient id="mascot-cheek" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#F8BBD0" stopOpacity="0.7" />
            <stop offset="100%" stopColor="#F8BBD0" stopOpacity="0" />
          </radialGradient>
          {/* Lavender glow */}
          <filter id="mascot-glow">
            <feGaussianBlur stdDeviation="6" result="blur" />
            <feFlood floodColor="#D8B4FE" floodOpacity="0.3" result="color" />
            <feComposite in="color" in2="blur" operator="in" result="glow" />
            <feMerge>
              <feMergeNode in="glow" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          {/* Shadow */}
          <filter id="mascot-shadow" x="-10%" y="-10%" width="120%" height="130%">
            <feDropShadow dx="0" dy="4" stdDeviation="8" floodColor="#D8B4FE" floodOpacity="0.2" />
          </filter>
        </defs>

        {/* Shadow ellipse on ground */}
        <ellipse cx="100" cy="185" rx="40" ry="8" fill="#E8E0E0" opacity="0.4" />

        {/* Body — rounded rectangle */}
        <rect
          x="45"
          y="50"
          width="110"
          height="120"
          rx="45"
          fill="url(#mascot-body)"
          filter="url(#mascot-shadow)"
          stroke="#ECECEC"
          strokeWidth="1"
        />

        {/* Glass shine on body */}
        <ellipse cx="85" cy="75" rx="30" ry="15" fill="white" opacity="0.5" />

        {/* Antenna */}
        <line x1="100" y1="50" x2="100" y2="30" stroke="#D8B4FE" strokeWidth="2.5" strokeLinecap="round" />
        <circle cx="100" cy="26" r="5" fill="#F48FB1" />
        {/* Antenna glow */}
        <circle cx="100" cy="26" r="8" fill="#F48FB1" opacity="0.2">
          {animated && (
            <animate attributeName="r" values="8;12;8" dur="2s" repeatCount="indefinite" />
          )}
        </circle>

        {/* ── Eyes ── */}
        {expression === "happy" && (
          <>
            {/* Left eye */}
            <ellipse cx="78" cy="100" rx="10" ry="12" fill="#2E2E2E" />
            <ellipse cx="76" cy="96" rx="4" ry="4" fill="white" opacity="0.9" />
            {/* Right eye */}
            <ellipse cx="122" cy="100" rx="10" ry="12" fill="#2E2E2E" />
            <ellipse cx="120" cy="96" rx="4" ry="4" fill="white" opacity="0.9" />
            {/* Mouth - gentle smile */}
            <path d="M85 125 Q100 140 115 125" stroke="#2E2E2E" strokeWidth="2.5" fill="none" strokeLinecap="round" />
          </>
        )}

        {expression === "thinking" && (
          <>
            {/* Left eye - looking up */}
            <ellipse cx="78" cy="98" rx="10" ry="12" fill="#2E2E2E" />
            <ellipse cx="76" cy="93" rx="4" ry="4" fill="white" opacity="0.9" />
            {/* Right eye - looking up */}
            <ellipse cx="122" cy="98" rx="10" ry="12" fill="#2E2E2E" />
            <ellipse cx="120" cy="93" rx="4" ry="4" fill="white" opacity="0.9" />
            {/* Mouth - small o */}
            <ellipse cx="100" cy="130" rx="5" ry="6" fill="#2E2E2E" opacity="0.6" />
          </>
        )}

        {expression === "waving" && (
          <>
            {/* Eyes - happy squint */}
            <path d="M68 100 Q78 90 88 100" stroke="#2E2E2E" strokeWidth="3" fill="none" strokeLinecap="round" />
            <path d="M112 100 Q122 90 132 100" stroke="#2E2E2E" strokeWidth="3" fill="none" strokeLinecap="round" />
            {/* Mouth */}
            <path d="M85 125 Q100 142 115 125" stroke="#2E2E2E" strokeWidth="2.5" fill="none" strokeLinecap="round" />
          </>
        )}

        {expression === "sleeping" && (
          <>
            {/* Closed eyes */}
            <path d="M68 102 Q78 96 88 102" stroke="#2E2E2E" strokeWidth="2.5" fill="none" strokeLinecap="round" />
            <path d="M112 102 Q122 96 132 102" stroke="#2E2E2E" strokeWidth="2.5" fill="none" strokeLinecap="round" />
            {/* Zzz */}
            <text x="140" y="70" fill="#D8B4FE" fontSize="14" fontWeight="bold" fontFamily="sans-serif" opacity="0.6">z</text>
            <text x="150" y="55" fill="#D8B4FE" fontSize="11" fontWeight="bold" fontFamily="sans-serif" opacity="0.4">z</text>
            <text x="158" y="44" fill="#D8B4FE" fontSize="9" fontWeight="bold" fontFamily="sans-serif" opacity="0.3">z</text>
          </>
        )}

        {expression === "excited" && (
          <>
            {/* Big sparkly eyes */}
            <ellipse cx="78" cy="100" rx="12" ry="14" fill="#2E2E2E" />
            <ellipse cx="75" cy="95" rx="5" ry="5" fill="white" opacity="0.9" />
            <circle cx="83" cy="102" r="2.5" fill="white" opacity="0.6" />
            <ellipse cx="122" cy="100" rx="12" ry="14" fill="#2E2E2E" />
            <ellipse cx="119" cy="95" rx="5" ry="5" fill="white" opacity="0.9" />
            <circle cx="127" cy="102" r="2.5" fill="white" opacity="0.6" />
            {/* Big smile */}
            <path d="M82 125 Q100 148 118 125" stroke="#2E2E2E" strokeWidth="2.5" fill="none" strokeLinecap="round" />
            {/* Sparkle stars */}
            <text x="38" y="65" fill="#F2C94C" fontSize="12" fontFamily="sans-serif">✦</text>
            <text x="155" y="58" fill="#F48FB1" fontSize="10" fontFamily="sans-serif">✦</text>
          </>
        )}

        {/* Cheeks (blush) */}
        <circle cx="60" cy="115" r="12" fill="url(#mascot-cheek)" />
        <circle cx="140" cy="115" r="12" fill="url(#mascot-cheek)" />

        {/* Arms */}
        {expression === "waving" ? (
          <>
            {/* Left arm normal */}
            <ellipse cx="38" cy="120" rx="10" ry="14" fill="url(#mascot-body)" stroke="#ECECEC" strokeWidth="1" />
            {/* Right arm - waving up */}
            <ellipse cx="162" cy="85" rx="10" ry="14" fill="url(#mascot-body)" stroke="#ECECEC" strokeWidth="1" transform="rotate(-30, 162, 85)">
              {animated && (
                <animateTransform
                  attributeName="transform"
                  type="rotate"
                  values="-30 162 85;-15 162 85;-30 162 85"
                  dur="0.6s"
                  repeatCount="indefinite"
                />
              )}
            </ellipse>
          </>
        ) : (
          <>
            <ellipse cx="38" cy="120" rx="10" ry="14" fill="url(#mascot-body)" stroke="#ECECEC" strokeWidth="1" />
            <ellipse cx="162" cy="120" rx="10" ry="14" fill="url(#mascot-body)" stroke="#ECECEC" strokeWidth="1" />
          </>
        )}

        {/* Feet */}
        <ellipse cx="80" cy="172" rx="16" ry="10" fill="url(#mascot-body)" stroke="#ECECEC" strokeWidth="1" />
        <ellipse cx="120" cy="172" rx="16" ry="10" fill="url(#mascot-body)" stroke="#ECECEC" strokeWidth="1" />

        {/* Heart badge on chest */}
        <g transform="translate(92, 135)">
          <path d="M8 3C8 1 6.5 0 5 0C3.5 0 2 1 2 3C2 1 0.5 0 -1 0C-2.5 0 -4 1 -4 3C-4 7 2 10 2 12C2 10 8 7 8 3Z"
            fill="#F48FB1" opacity="0.6" />
        </g>
      </svg>
    </Wrapper>
  );
}
