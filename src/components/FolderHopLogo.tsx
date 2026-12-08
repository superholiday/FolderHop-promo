import React from 'react';
import { interpolate, useCurrentFrame } from 'remotion';

interface FolderHopLogoProps {
  size?: number;
  animateArrow?: boolean;
  arrowStartFrame?: number;
  glow?: boolean;
}

export const FolderHopLogo: React.FC<FolderHopLogoProps> = ({
  size = 128,
  animateArrow = false,
  arrowStartFrame = 0,
  glow = true,
}) => {
  const frame = useCurrentFrame();
  const localFrame = Math.max(0, frame - arrowStartFrame);

  const arcProgress = animateArrow
    ? interpolate(localFrame, [0, 24], [0, 1], { extrapolateRight: 'clamp' })
    : 1;
  const headProgress = animateArrow
    ? interpolate(localFrame, [16, 30], [0, 1], { extrapolateRight: 'clamp' })
    : 1;

  // Approximate path lengths for stroke-dasharray reveal
  const arcLen = 140;
  const headLen = 90;

  return (
    <div
      style={{
        width: size,
        height: size,
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        filter: glow ? 'drop-shadow(0 16px 36px rgba(245, 158, 11, 0.35))' : undefined,
      }}
    >
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" width={size} height={size}>
        <defs>
          <linearGradient id="fhBackGrad" x1="20" y1="38" x2="220" y2="180" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#D97706" />
            <stop offset="100%" stopColor="#B45309" />
          </linearGradient>
          <linearGradient id="fhFrontGrad" x1="28" y1="82" x2="230" y2="216" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FCD34D" />
            <stop offset="52%" stopColor="#F59E0B" />
            <stop offset="100%" stopColor="#E07A00" />
          </linearGradient>
          <radialGradient id="fhFlapSheen" cx="25%" cy="10%" r="75%">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.28" />
            <stop offset="65%" stopColor="#FFFFFF" stopOpacity="0.04" />
            <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="fhArrowGrad" x1="68" y1="184" x2="184" y2="128" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FFFBEB" />
            <stop offset="40%" stopColor="#FFFFFF" />
            <stop offset="100%" stopColor="#FFFFFF" />
          </linearGradient>
          <filter id="fhFolderDropShadow" x="-12%" y="-10%" width="124%" height="128%">
            <feDropShadow dx="0" dy="6" stdDeviation="6" floodColor="#451A03" floodOpacity="0.24" />
          </filter>
          <filter id="fhFlapShadow" x="-10%" y="-20%" width="120%" height="140%">
            <feDropShadow dx="0" dy="-3" stdDeviation="4" floodColor="#78350F" floodOpacity="0.30" />
          </filter>
          <filter id="fhArrowShadow" x="-18%" y="-18%" width="136%" height="144%">
            <feDropShadow dx="0" dy="4" stdDeviation="3.5" floodColor="#92400E" floodOpacity="0.42" />
          </filter>
        </defs>

        <g filter="url(#fhFolderDropShadow)">
          <path
            d="M 20,58 Q 20,38 40,38 L 94,38 C 110,38 118,64 138,64 L 216,64 Q 236,64 236,84 L 236,194 Q 236,216 214,216 L 42,216 Q 20,216 20,194 Z"
            fill="url(#fhBackGrad)"
          />
        </g>

        <rect x="34" y="73" width="188" height="20" rx="8" fill="#FEF3C7" fillOpacity="0.45" />

        <g filter="url(#fhFlapShadow)">
          <path
            d="M 20,100 Q 20,82 38,82 L 218,82 Q 236,82 236,100 L 236,194 Q 236,216 214,216 L 42,216 Q 20,216 20,194 Z"
            fill="url(#fhFrontGrad)"
          />
          <path
            d="M 20,100 Q 20,82 38,82 L 218,82 Q 236,82 236,100 L 236,194 Q 236,216 214,216 L 42,216 Q 20,216 20,194 Z"
            fill="url(#fhFlapSheen)"
          />
        </g>

        <path
          d="M 38,83.2 L 218,83.2"
          stroke="#FFFFFF"
          strokeOpacity="0.46"
          strokeWidth="2.2"
          strokeLinecap="round"
        />

        <g filter="url(#fhArrowShadow)">
          <path
            d="M 68,180 Q 112,116 180,137"
            fill="none"
            stroke="url(#fhArrowGrad)"
            strokeWidth="20"
            strokeLinecap="round"
            strokeDasharray={arcLen}
            strokeDashoffset={arcLen * (1 - arcProgress)}
          />
          <path
            d="M 157,102 L 182,138 L 141,155"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="20"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeDasharray={headLen}
            strokeDashoffset={headLen * (1 - headProgress)}
            opacity={headProgress > 0.02 ? 1 : 0}
          />
        </g>
      </svg>
    </div>
  );
};
