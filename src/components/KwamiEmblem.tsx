"use client";

import React from "react";
import type { Kwami } from "@/types/miraculous";

interface KwamiEmblemProps {
  kwami: Kwami;
  size?: number;
  className?: string;
}

/**
 * Custom sacred-geometry SVG emblem representing each of the 21 canon Kwamis
 * in their signature Miraculous color palette.
 */
export function KwamiEmblem({
  kwami,
  size = 96,
  className = "",
}: KwamiEmblemProps) {
  const { primary, secondary, accent } = kwami.colors;
  const gradId = `emblem-grad-${kwami.id}`;
  const glowId = `emblem-glow-${kwami.id}`;

  const renderGlyph = () => {
    switch (kwami.id) {
      case "tikki":
        return (
          <g>
            <circle cx="50" cy="50" r="26" fill={primary} stroke="#FFD700" strokeWidth="2.2" />
            <circle cx="50" cy="50" r="5.2" fill={secondary} />
            <circle cx="38" cy="38" r="4.2" fill={secondary} />
            <circle cx="62" cy="38" r="4.2" fill={secondary} />
            <circle cx="38" cy="62" r="4.2" fill={secondary} />
            <circle cx="62" cy="62" r="4.2" fill={secondary} />
          </g>
        );
      case "plagg":
        return (
          <g>
            <circle cx="50" cy="50" r="26" fill={secondary} stroke={primary} strokeWidth="2.5" />
            <ellipse cx="50" cy="57" rx="11" ry="8.5" fill={primary} />
            <circle cx="36" cy="43" r="4.5" fill={primary} />
            <circle cx="45" cy="35" r="4.5" fill={primary} />
            <circle cx="55" cy="35" r="4.5" fill={primary} />
            <circle cx="64" cy="43" r="4.5" fill={primary} />
          </g>
        );
      case "nooroo":
        return (
          <g>
            <path
              d="M50 48 C35 24, 18 32, 26 50 C18 64, 36 74, 50 56 C64 74, 82 64, 74 50 C82 32, 65 24, 50 48 Z"
              fill={primary}
              stroke={accent}
              strokeWidth="2"
            />
            <rect x="48" y="32" width="4" height="36" rx="2" fill={accent} />
            <circle cx="35" cy="46" r="4" fill={accent} opacity="0.7" />
            <circle cx="65" cy="46" r="4" fill={accent} opacity="0.7" />
          </g>
        );
      case "duusu":
        return (
          <g>
            <path
              d="M50 20 C67 32, 72 52, 50 80 C28 52, 33 32, 50 20 Z"
              fill={primary}
              stroke={accent}
              strokeWidth="2"
            />
            <ellipse cx="50" cy="46" rx="11" ry="15" fill={secondary} stroke={accent} strokeWidth="1.5" />
            <ellipse cx="50" cy="47" rx="5.5" ry="7.5" fill="#D90429" />
            <circle cx="50" cy="45" r="2.5" fill={accent} />
          </g>
        );
      case "wayzz":
        return (
          <g>
            <polygon
              points="50,22 73,36 73,64 50,78 27,64 27,36"
              fill={primary}
              stroke={accent}
              strokeWidth="2.5"
            />
            <polygon
              points="50,33 63,41 63,59 50,67 37,59 37,41"
              fill={secondary}
              stroke={accent}
              strokeWidth="1.8"
            />
            <line x1="50" y1="22" x2="50" y2="33" stroke={accent} strokeWidth="1.6" />
            <line x1="73" y1="36" x2="63" y2="41" stroke={accent} strokeWidth="1.6" />
            <line x1="73" y1="64" x2="63" y2="59" stroke={accent} strokeWidth="1.6" />
            <line x1="50" y1="78" x2="50" y2="67" stroke={accent} strokeWidth="1.6" />
            <line x1="27" y1="64" x2="37" y2="59" stroke={accent} strokeWidth="1.6" />
            <line x1="27" y1="36" x2="37" y2="41" stroke={accent} strokeWidth="1.6" />
          </g>
        );
      case "trixx":
        return (
          <g>
            <path
              d="M32 74 C22 50, 34 26, 62 24 C74 36, 74 60, 50 76 C44 68, 42 58, 52 50 C40 52, 34 62, 32 74 Z"
              fill={primary}
              stroke={accent}
              strokeWidth="2"
            />
            <path d="M55 25 C66 28, 70 37, 68 45 C61 42, 56 36, 55 25 Z" fill="#FFFFFF" />
          </g>
        );
      case "pollen":
        return (
          <g>
            <ellipse cx="50" cy="52" rx="18" ry="24" fill={primary} stroke={accent} strokeWidth="2" />
            <path d="M33 44 H67 M32 53 H68 M35 62 H65" stroke={secondary} strokeWidth="4.2" />
            <ellipse cx="32" cy="40" rx="10" ry="6" transform="rotate(-25 32 40)" fill={accent} opacity="0.85" />
            <ellipse cx="68" cy="40" rx="10" ry="6" transform="rotate(25 68 40)" fill={accent} opacity="0.85" />
          </g>
        );
      case "mullo":
        return (
          <g>
            <circle cx="34" cy="36" r="11" fill={primary} stroke={accent} strokeWidth="2" />
            <circle cx="66" cy="36" r="11" fill={primary} stroke={accent} strokeWidth="2" />
            <circle cx="50" cy="56" r="18" fill={secondary} stroke={accent} strokeWidth="2" />
            <circle cx="50" cy="56" r="6" fill={primary} />
          </g>
        );
      case "stompp":
        return (
          <g>
            <path
              d="M24 30 C24 50, 38 52, 50 52 C62 52, 76 50, 76 30 C72 42, 62 43, 50 43 C38 43, 28 42, 24 30 Z"
              fill={accent}
            />
            <circle cx="50" cy="60" r="15" fill="none" stroke={primary} strokeWidth="5.5" />
            <circle cx="50" cy="60" r="7" fill={primary} />
          </g>
        );
      case "roaar":
        return (
          <g>
            <circle cx="50" cy="50" r="25" fill={primary} stroke={accent} strokeWidth="2.2" />
            <path
              d="M32 38 L44 43 L34 50 L46 55 L34 62 M68 38 L56 43 L66 50 L54 55 L66 62"
              fill="none"
              stroke={secondary}
              strokeWidth="4"
              strokeLinecap="round"
            />
            <polygon points="50,32 54,48 50,68 46,48" fill={accent} />
          </g>
        );
      case "fluff":
        return (
          <g>
            <ellipse cx="42" cy="27" rx="5" ry="13" fill={accent} stroke={primary} strokeWidth="2" />
            <ellipse cx="58" cy="27" rx="5" ry="13" fill={accent} stroke={primary} strokeWidth="2" />
            <circle cx="50" cy="56" r="20" fill={secondary} stroke={primary} strokeWidth="3" />
            <line x1="50" y1="56" x2="50" y2="43" stroke={primary} strokeWidth="3" strokeLinecap="round" />
            <line x1="50" y1="56" x2="61" y2="60" stroke={primary} strokeWidth="2.5" strokeLinecap="round" />
            <circle cx="50" cy="56" r="3" fill={primary} />
          </g>
        );
      case "longg":
        return (
          <g>
            <circle cx="50" cy="50" r="24" fill="none" stroke={secondary} strokeWidth="3" />
            <path
              d="M50 24 L62 46 L52 46 L60 74 L38 50 L49 50 Z"
              fill={primary}
              stroke={accent}
              strokeWidth="1.8"
            />
          </g>
        );
      case "sass":
        return (
          <g>
            <circle
              cx="50"
              cy="50"
              r="22"
              fill="none"
              stroke={primary}
              strokeWidth="6.5"
              strokeDasharray="112 24"
            />
            <polygon points="69,34 78,44 65,45" fill={accent} />
            <circle cx="50" cy="50" r="8" fill={secondary} stroke={accent} strokeWidth="2" />
          </g>
        );
      case "kaalki":
        return (
          <g>
            <path
              d="M32 32 V54 C32 68, 68 68, 68 54 V32"
              fill="none"
              stroke={accent}
              strokeWidth="6.5"
              strokeLinecap="round"
            />
            <ellipse cx="50" cy="48" rx="9" ry="14" fill={primary} stroke={accent} strokeWidth="1.8" />
          </g>
        );
      case "ziggy":
        return (
          <g>
            <path
              d="M30 46 C26 28, 44 26, 46 38 M70 46 C74 28, 56 26, 54 38"
              fill="none"
              stroke={accent}
              strokeWidth="4.5"
              strokeLinecap="round"
            />
            <path d="M36 68 L64 40" stroke={primary} strokeWidth="5" strokeLinecap="round" />
            <circle cx="66" cy="38" r="6" fill={accent} />
            <circle cx="50" cy="60" r="9" fill={primary} stroke={accent} strokeWidth="2" />
          </g>
        );
      case "xuppu":
        return (
          <g>
            <path
              d="M28 52 C28 34, 72 34, 72 52"
              fill="none"
              stroke={accent}
              strokeWidth="5"
              strokeLinecap="round"
            />
            <path
              d="M36 64 C44 46, 56 74, 64 56"
              fill="none"
              stroke={primary}
              strokeWidth="5"
              strokeLinecap="round"
            />
            <circle cx="50" cy="36" r="6" fill={primary} stroke={accent} strokeWidth="2" />
          </g>
        );
      case "orikko":
        return (
          <g>
            <circle cx="50" cy="58" r="14" fill={accent} stroke={primary} strokeWidth="2.5" />
            <path
              d="M50 22 V36 M30 30 L39 40 M70 30 L61 40 M22 50 H34 M78 50 H66"
              stroke={primary}
              strokeWidth="4"
              strokeLinecap="round"
            />
          </g>
        );
      case "barkk":
        return (
          <g>
            <circle cx="50" cy="50" r="24" fill={secondary} stroke={accent} strokeWidth="2.5" />
            <circle cx="50" cy="50" r="11" fill={primary} stroke={accent} strokeWidth="2" />
            <path d="M50 26 V35 M50 65 V74 M26 50 H35 M65 50 H74" stroke={accent} strokeWidth="3" strokeLinecap="round" />
          </g>
        );
      case "daizzi":
        return (
          <g>
            <path
              d="M50 74 C30 58, 24 44, 34 34 C41 27, 48 33, 50 38 C52 33, 59 27, 66 34 C76 44, 70 58, 50 74 Z"
              fill={primary}
              stroke={accent}
              strokeWidth="2.2"
            />
            <circle cx="50" cy="50" r="6" fill={accent} />
          </g>
        );
      case "liiri":
        return (
          <g>
            <path
              d="M50 36 L20 34 L34 52 L26 62 L50 56 L74 62 L66 52 L80 34 Z"
              fill={primary}
              stroke={accent}
              strokeWidth="2"
              strokeLinejoin="round"
            />
            <polygon points="50,24 55,44 50,74 45,44" fill={accent} />
          </g>
        );
      case "gimmi":
        return (
          <g>
            <circle cx="50" cy="50" r="26" fill={primary} stroke="#FFD700" strokeWidth="2.5" />
            <path d="M50 24 A26 26 0 0 1 50 76 A13 13 0 0 1 50 50 A13 13 0 0 0 50 24 Z" fill={secondary} />
            <circle cx="50" cy="37" r="4.5" fill={secondary} />
            <circle cx="50" cy="63" r="4.5" fill={primary} />
            <polygon
              points="50,15 53,23 61,23 55,28 57,36 50,31 43,36 45,28 39,23 47,23"
              fill="#FFD700"
              opacity="0.9"
            />
          </g>
        );
    }
  };

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      className={className}
      aria-label={`${kwami.name} Miraculous Emblem`}
    >
      <defs>
        <radialGradient id={gradId} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor={primary} stopOpacity="0.35" />
          <stop offset="70%" stopColor={secondary} stopOpacity="0.65" />
          <stop offset="100%" stopColor="#090710" stopOpacity="0.95" />
        </radialGradient>
        <filter id={glowId} x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="2.5" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {/* Octagonal Miracle Box Frame */}
      <polygon
        points="31,6 69,6 94,31 94,69 69,94 31,94 6,69 6,31"
        fill={`url(#${gradId})`}
        stroke="#D4AF37"
        strokeWidth="2.4"
      />
      <polygon
        points="34,12 66,12 88,34 88,66 66,88 34,88 12,66 12,34"
        fill="none"
        stroke={accent}
        strokeOpacity="0.45"
        strokeWidth="1"
        strokeDasharray="3 3"
      />

      <g filter={`url(#${glowId})`}>{renderGlyph()}</g>
    </svg>
  );
}
