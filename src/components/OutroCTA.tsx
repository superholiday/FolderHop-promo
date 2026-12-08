import React from 'react';
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { COPY, Locale } from '../i18n';
import { COLORS, FONTS, SPRING_SMOOTH } from '../theme';
import { FolderHopLogo } from './FolderHopLogo';

interface OutroCTAProps {
  locale: Locale;
  startFrame?: number;
}

export const OutroCTA: React.FC<OutroCTAProps> = ({ locale, startFrame = 0 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const f = Math.max(0, frame - startFrame);
  const t = COPY[locale];

  const logoP = spring({ frame: f, fps, config: SPRING_SMOOTH });
  const textP = spring({ frame: Math.max(0, f - 6), fps, config: SPRING_SMOOTH });
  const ctaP = spring({ frame: Math.max(0, f - 14), fps, config: SPRING_SMOOTH });

  return (
    <AbsoluteFill
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        fontFamily: FONTS.sans,
        padding: '0 80px',
      }}
    >
      <div
        style={{
          transform: `scale(${interpolate(logoP, [0, 1], [0.75, 1])})`,
          opacity: logoP,
        }}
      >
        <FolderHopLogo size={146} animateArrow arrowStartFrame={startFrame + 6} glow />
      </div>

      <div
        style={{
          marginTop: 26,
          display: 'flex',
          alignItems: 'baseline',
          gap: 16,
          opacity: textP,
          transform: `translateY(${interpolate(textP, [0, 1], [20, 0])}px)`,
        }}
      >
        <span
          style={{
            fontSize: 72,
            fontWeight: 800,
            letterSpacing: '-0.03em',
            background: 'linear-gradient(135deg, #FFFBEB 0%, #FCD34D 55%, #F59E0B 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
          }}
        >
          FolderHop
        </span>
        {locale === 'zh' && (
          <span style={{ fontSize: 34, fontWeight: 700, color: COLORS.textSecondary }}>
            文件夹快跳
          </span>
        )}
      </div>

      <p
        style={{
          margin: '12px 0 0 0',
          fontSize: 30,
          fontWeight: 500,
          color: COLORS.textPrimary,
          opacity: textP,
          transform: `translateY(${interpolate(textP, [0, 1], [14, 0])}px)`,
        }}
      >
        {t.outro.slogan}
      </p>

      {/* Evergreen feature pills */}
      <div
        style={{
          marginTop: 28,
          display: 'flex',
          alignItems: 'center',
          gap: 14,
          opacity: ctaP,
          transform: `translateY(${interpolate(ctaP, [0, 1], [16, 0])}px)`,
        }}
      >
        {t.outro.badges.map((b) => (
          <div
            key={b}
            style={{
              padding: '9px 20px',
              borderRadius: 999,
              backgroundColor: 'rgba(255, 255, 255, 0.06)',
              border: '1px solid rgba(255, 255, 255, 0.14)',
              color: COLORS.textPrimary,
              fontSize: 18,
              fontWeight: 600,
            }}
          >
            {b}
          </div>
        ))}
      </div>

      {/* GitHub Repo CTA Pill */}
      <div
        style={{
          marginTop: 34,
          padding: '16px 34px',
          borderRadius: 18,
          background: 'linear-gradient(135deg, rgba(245, 158, 11, 0.2) 0%, rgba(217, 119, 6, 0.12) 100%)',
          border: '1.5px solid rgba(252, 211, 77, 0.5)',
          boxShadow: '0 20px 50px rgba(245, 158, 11, 0.22)',
          display: 'flex',
          alignItems: 'center',
          gap: 16,
          opacity: ctaP,
          transform: `translateY(${interpolate(ctaP, [0, 1], [20, 0])}px)`,
        }}
      >
        <svg width="28" height="28" viewBox="0 0 24 24" fill="#FCD34D">
          <path d="M12 0.5C5.37 0.5 0 5.87 0 12.5c0 5.3 3.44 9.8 8.21 11.39.6.11.82-.26.82-.58 0-.29-.01-1.04-.02-2.05-3.34.73-4.04-1.61-4.04-1.61-.55-1.39-1.34-1.76-1.34-1.76-1.09-.75.08-.73.08-.73 1.21.08 1.84 1.24 1.84 1.24 1.07 1.84 2.81 1.31 3.5 1 .11-.78.42-1.31.76-1.61-2.67-.3-5.47-1.33-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.12-.3-.54-1.52.12-3.18 0 0 1.01-.32 3.3 1.23a11.5 11.5 0 0 1 6.01 0c2.29-1.55 3.3-1.23 3.3-1.23.66 1.66.24 2.88.12 3.18.77.84 1.24 1.91 1.24 3.22 0 4.61-2.81 5.63-5.48 5.92.43.37.81 1.1.81 2.22 0 1.61-.01 2.9-.01 3.29 0 .32.22.7.83.58C20.57 22.3 24 17.8 24 12.5 24 5.87 18.63 0.5 12 0.5z" />
        </svg>
        <span
          style={{
            fontFamily: FONTS.mono,
            fontSize: 24,
            fontWeight: 700,
            color: '#FFFBEB',
            letterSpacing: '0.01em',
          }}
        >
          github.com/superholiday/FolderHop
        </span>
      </div>
    </AbsoluteFill>
  );
};
