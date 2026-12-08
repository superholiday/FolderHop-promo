import React from 'react';
import { interpolate, useCurrentFrame } from 'remotion';

interface JumpArcOverlayProps {
  fromX: number;
  fromY: number;
  toX: number;
  toY: number;
  startFrame: number;
  durationFrames?: number;
  curveOffset?: number;
}

export const JumpArcOverlay: React.FC<JumpArcOverlayProps> = ({
  fromX,
  fromY,
  toX,
  toY,
  startFrame,
  durationFrames = 24,
  curveOffset = -140,
}) => {
  const frame = useCurrentFrame();
  const local = frame - startFrame;
  if (local < 0 || local > durationFrames + 18) return null;

  const t = interpolate(local, [0, durationFrames], [0, 1], { extrapolateRight: 'clamp' });
  const fadeOut = interpolate(local, [durationFrames, durationFrames + 18], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const cx = (fromX + toX) / 2;
  const cy = Math.min(fromY, toY) + curveOffset;
  const pathD = `M ${fromX} ${fromY} Q ${cx} ${cy} ${toX} ${toY}`;

  // Quadratic Bezier head point
  const headX = (1 - t) * (1 - t) * fromX + 2 * (1 - t) * t * cx + t * t * toX;
  const headY = (1 - t) * (1 - t) * fromY + 2 * (1 - t) * t * cy + t * t * toY;

  const approxLen = 1100;

  return (
    <svg
      width={1920}
      height={1080}
      viewBox="0 0 1920 1080"
      style={{
        position: 'absolute',
        inset: 0,
        pointerEvents: 'none',
        zIndex: 45,
        opacity: fadeOut,
      }}
    >
      <defs>
        <linearGradient id="jumpArcGrad" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#F59E0B" stopOpacity="0.2" />
          <stop offset="60%" stopColor="#FCD34D" stopOpacity="0.95" />
          <stop offset="100%" stopColor="#FFFFFF" stopOpacity="1" />
        </linearGradient>
        <filter id="jumpArcGlow" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="6" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      <path
        d={pathD}
        fill="none"
        stroke="url(#jumpArcGrad)"
        strokeWidth="5"
        strokeLinecap="round"
        strokeDasharray={approxLen}
        strokeDashoffset={approxLen * (1 - t)}
        filter="url(#jumpArcGlow)"
      />

      <circle cx={headX} cy={headY} r={10} fill="#FFFBEB" filter="url(#jumpArcGlow)" />
      <circle cx={headX} cy={headY} r={20} fill="rgba(252, 211, 77, 0.3)" />
    </svg>
  );
};
