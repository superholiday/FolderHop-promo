import React from 'react';
import { interpolate, useCurrentFrame } from 'remotion';

interface AnimatedCursorProps {
  x: number;
  y: number;
  clickFrame?: number;
  visible?: boolean;
}

export const AnimatedCursor: React.FC<AnimatedCursorProps> = ({
  x,
  y,
  clickFrame = -999,
  visible = true,
}) => {
  const frame = useCurrentFrame();
  if (!visible) return null;

  const clickAge = frame - clickFrame;
  const isClicking = clickAge >= 0 && clickAge < 18;
  const pressScale = isClicking
    ? interpolate(clickAge, [0, 4, 12], [1, 0.84, 1], { extrapolateRight: 'clamp' })
    : 1;
  const ringScale = isClicking ? interpolate(clickAge, [0, 18], [0.3, 2.1], { extrapolateRight: 'clamp' }) : 0;
  const ringOpacity = isClicking ? interpolate(clickAge, [0, 18], [0.85, 0], { extrapolateRight: 'clamp' }) : 0;

  return (
    <div
      style={{
        position: 'absolute',
        left: x,
        top: y,
        pointerEvents: 'none',
        zIndex: 50,
      }}
    >
      {ringOpacity > 0.01 && (
        <div
          style={{
            position: 'absolute',
            left: -18,
            top: -18,
            width: 36,
            height: 36,
            borderRadius: '50%',
            border: '2.5px solid #FCD34D',
            transform: `scale(${ringScale})`,
            opacity: ringOpacity,
          }}
        />
      )}

      <svg
        width="32"
        height="32"
        viewBox="0 0 28 28"
        style={{
          transform: `scale(${pressScale})`,
          transformOrigin: '2px 2px',
          filter: 'drop-shadow(0 4px 8px rgba(0,0,0,0.55))',
        }}
      >
        <path
          d="M 4 3 L 4 23 L 9.5 17.8 L 13.8 25.5 L 16.8 24 L 12.5 16.2 L 19.8 16.2 Z"
          fill="#FFFFFF"
          stroke="#0F172A"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
};
