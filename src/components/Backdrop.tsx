import React from 'react';
import { AbsoluteFill, interpolate, useCurrentFrame } from 'remotion';
import { COLORS, FONTS } from '../theme';

interface BackdropProps {
  accentColor?: string;
  secondaryColor?: string;
}

export const Backdrop: React.FC<BackdropProps> = ({
  accentColor = 'rgba(245, 158, 11, 0.14)',
  secondaryColor = 'rgba(59, 130, 246, 0.09)',
}) => {
  const frame = useCurrentFrame();
  const driftX = Math.sin(frame * 0.015) * 60;
  const driftY = Math.cos(frame * 0.012) * 35;
  const pulse = interpolate(Math.sin(frame * 0.03), [-1, 1], [0.85, 1.1]);

  return (
    <AbsoluteFill
      style={{
        backgroundColor: COLORS.bgDeep,
        fontFamily: FONTS.sans,
        overflow: 'hidden',
      }}
    >
      {/* Subtle architectural grid */}
      <AbsoluteFill
        style={{
          backgroundImage: `
            linear-gradient(to right, rgba(255,255,255,0.035) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(255,255,255,0.035) 1px, transparent 1px)
          `,
          backgroundSize: '64px 64px',
          maskImage: 'radial-gradient(ellipse 80% 75% at 50% 50%, black 35%, transparent 100%)',
        }}
      />

      {/* Primary ambient amber glow */}
      <div
        style={{
          position: 'absolute',
          left: `calc(28% + ${driftX}px)`,
          top: `calc(18% + ${driftY}px)`,
          width: 900,
          height: 700,
          borderRadius: '50%',
          background: `radial-gradient(circle, ${accentColor} 0%, transparent 65%)`,
          transform: `translate(-50%, -50%) scale(${pulse})`,
          pointerEvents: 'none',
        }}
      />

      {/* Secondary cool counter glow */}
      <div
        style={{
          position: 'absolute',
          right: `calc(12% - ${driftX * 0.6}px)`,
          bottom: `calc(10% - ${driftY * 0.6}px)`,
          width: 780,
          height: 620,
          borderRadius: '50%',
          background: `radial-gradient(circle, ${secondaryColor} 0%, transparent 65%)`,
          transform: 'translate(35%, 35%)',
          pointerEvents: 'none',
        }}
      />

      {/* Soft top edge highlight & vignette */}
      <AbsoluteFill
        style={{
          background:
            'radial-gradient(circle at 50% 45%, transparent 55%, rgba(0,0,0,0.55) 100%)',
          pointerEvents: 'none',
        }}
      />
    </AbsoluteFill>
  );
};
