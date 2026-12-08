import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { COLORS, FONTS, SPRING_SMOOTH } from '../theme';

interface KineticTitleProps {
  kicker: string;
  title: string;
  subtitle?: string;
  align?: 'center' | 'left';
  startFrame?: number;
  maxWidth?: number;
  kickerColor?: string;
}

export const KineticTitle: React.FC<KineticTitleProps> = ({
  kicker,
  title,
  subtitle,
  align = 'center',
  startFrame = 0,
  maxWidth = 1280,
  kickerColor = COLORS.amberLight,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const f = Math.max(0, frame - startFrame);

  const p1 = spring({ frame: f, fps, config: SPRING_SMOOTH });
  const p2 = spring({ frame: Math.max(0, f - 4), fps, config: SPRING_SMOOTH });
  const p3 = spring({ frame: Math.max(0, f - 8), fps, config: SPRING_SMOOTH });

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: align === 'center' ? 'center' : 'flex-start',
        textAlign: align,
        maxWidth,
        width: '100%',
        marginInline: align === 'center' ? 'auto' : undefined,
        fontFamily: FONTS.sans,
      }}
    >
      <div
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: 8,
          padding: '6px 16px',
          borderRadius: 999,
          backgroundColor: 'rgba(245, 158, 11, 0.12)',
          border: '1px solid rgba(245, 158, 11, 0.35)',
          color: kickerColor,
          fontSize: 16,
          fontWeight: 700,
          letterSpacing: '0.08em',
          textTransform: 'uppercase',
          opacity: p1,
          transform: `translateY(${interpolate(p1, [0, 1], [16, 0])}px)`,
        }}
      >
        <span
          style={{
            width: 8,
            height: 8,
            borderRadius: '50%',
            backgroundColor: kickerColor,
            boxShadow: `0 0 12px ${kickerColor}`,
          }}
        />
        {kicker}
      </div>

      <h1
        style={{
          margin: '16px 0 0 0',
          fontSize: 52,
          lineHeight: 1.18,
          fontWeight: 800,
          color: COLORS.textPrimary,
          letterSpacing: '-0.02em',
          opacity: p2,
          transform: `translateY(${interpolate(p2, [0, 1], [20, 0])}px)`,
        }}
      >
        {title}
      </h1>

      {subtitle && (
        <p
          style={{
            margin: '12px 0 0 0',
            fontSize: 23,
            lineHeight: 1.45,
            fontWeight: 400,
            color: COLORS.textSecondary,
            opacity: p3,
            transform: `translateY(${interpolate(p3, [0, 1], [14, 0])}px)`,
          }}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
};
