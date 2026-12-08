import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { COLORS, FONTS, SPRING_SNAPPY } from '../theme';

interface KeycapBadgeProps {
  keys: string[];
  pressFrame?: number;
  releaseFrame?: number;
  scale?: number;
  label?: string;
}

export const KeycapBadge: React.FC<KeycapBadgeProps> = ({
  keys,
  pressFrame = 9999,
  releaseFrame = 9999,
  scale = 1,
  label,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const isPressed = frame >= pressFrame && frame < releaseFrame;
  const pressSpring = spring({
    frame: frame >= pressFrame ? frame - pressFrame : 0,
    fps,
    config: SPRING_SNAPPY,
  });

  const releaseSpring =
    frame >= releaseFrame
      ? spring({
          frame: frame - releaseFrame,
          fps,
          config: SPRING_SNAPPY,
        })
      : 0;

  const activeAmt =
    frame < pressFrame
      ? 0
      : frame < releaseFrame
        ? pressSpring
        : Math.max(0, 1 - releaseSpring);

  const rippleAge = frame >= pressFrame ? frame - pressFrame : -1;
  const rippleScale = rippleAge >= 0 ? interpolate(rippleAge, [0, 26], [0.8, 1.85], { extrapolateRight: 'clamp' }) : 0;
  const rippleOpacity = rippleAge >= 0 ? interpolate(rippleAge, [0, 26], [0.75, 0], { extrapolateRight: 'clamp' }) : 0;

  return (
    <div
      style={{
        position: 'relative',
        display: 'inline-flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: 10,
        transform: `scale(${scale})`,
        fontFamily: FONTS.sans,
      }}
    >
      {/* Expanding amber pulse ring */}
      {rippleOpacity > 0.01 && (
        <div
          style={{
            position: 'absolute',
            inset: -12,
            borderRadius: 24,
            border: `2px solid ${COLORS.amberLight}`,
            transform: `scale(${rippleScale})`,
            opacity: rippleOpacity,
            pointerEvents: 'none',
          }}
        />
      )}

      <div
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: 10,
          padding: '12px 18px',
          borderRadius: 20,
          backgroundColor: isPressed ? 'rgba(245, 158, 11, 0.16)' : 'rgba(17, 20, 28, 0.92)',
          border: `1.5px solid ${activeAmt > 0.2 ? COLORS.amber : 'rgba(255,255,255,0.14)'}`,
          boxShadow:
            activeAmt > 0.2
              ? '0 14px 40px rgba(245, 158, 11, 0.35), inset 0 1px 0 rgba(255,255,255,0.15)'
              : '0 18px 42px rgba(0,0,0,0.55), inset 0 1px 0 rgba(255,255,255,0.08)',
        }}
      >
        {keys.map((k, idx) => (
          <React.Fragment key={k}>
            {idx > 0 && (
              <span
                style={{
                  color: activeAmt > 0.2 ? COLORS.amberLight : COLORS.textSecondary,
                  fontSize: 22,
                  fontWeight: 700,
                }}
              >
                +
              </span>
            )}
            <div
              style={{
                minWidth: k.length > 2 ? 78 : 54,
                height: 52,
                padding: '0 16px',
                borderRadius: 12,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontFamily: FONTS.mono,
                fontSize: 23,
                fontWeight: 700,
                color: activeAmt > 0.2 ? '#111827' : COLORS.textPrimary,
                background:
                  activeAmt > 0.2
                    ? 'linear-gradient(180deg, #FCD34D 0%, #F59E0B 100%)'
                    : 'linear-gradient(180deg, #2A303E 0%, #1C202B 100%)',
                border: `1px solid ${activeAmt > 0.2 ? '#FDE68A' : 'rgba(255,255,255,0.16)'}`,
                boxShadow:
                  activeAmt > 0.2
                    ? '0 2px 0 #B45309, 0 0 22px rgba(245, 158, 11, 0.5)'
                    : '0 6px 0 #0D0F14, 0 8px 14px rgba(0,0,0,0.45)',
                transform: `translateY(${activeAmt * 4}px)`,
              }}
            >
              {k}
            </div>
          </React.Fragment>
        ))}
      </div>

      {label && (
        <div
          style={{
            fontSize: 15,
            fontWeight: 600,
            color: activeAmt > 0.2 ? COLORS.amberLight : COLORS.textSecondary,
            letterSpacing: '0.02em',
          }}
        >
          {label}
        </div>
      )}
    </div>
  );
};
