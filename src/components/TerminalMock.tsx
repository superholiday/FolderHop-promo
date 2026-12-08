import React from 'react';
import { interpolate, useCurrentFrame } from 'remotion';
import { COLORS, FONTS } from '../theme';
import { DesktopWindow } from './DesktopWindow';

interface TerminalMockProps {
  title: string;
  badge?: string;
  prompt: string;
  command: string;
  newPrompt?: string;
  typeStartFrame: number;
  typeDuration?: number;
  active?: boolean;
  width?: number;
  height?: number;
  accentColor?: string;
  clipboardPill?: string;
}

export const TerminalMock: React.FC<TerminalMockProps> = ({
  title,
  badge,
  prompt,
  command,
  newPrompt,
  typeStartFrame,
  typeDuration = 22,
  active = true,
  width = 740,
  height = 420,
  accentColor = COLORS.amber,
  clipboardPill,
}) => {
  const frame = useCurrentFrame();
  const local = frame - typeStartFrame;
  const progress = interpolate(local, [0, typeDuration], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const charCount = Math.floor(progress * command.length);
  const typed = command.slice(0, charCount);
  const finished = local >= typeDuration + 8;
  const caretOn = Math.floor(frame / 16) % 2 === 0;

  return (
    <DesktopWindow
      title={title}
      badge={badge}
      active={active}
      width={width}
      height={height}
      icon={
        <div
          style={{
            width: 18,
            height: 18,
            borderRadius: 4,
            backgroundColor: '#0F172A',
            border: `1.5px solid ${accentColor}`,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontFamily: FONTS.mono,
            fontSize: 10,
            fontWeight: 800,
            color: accentColor,
          }}
        >
          &gt;_
        </div>
      }
    >
      <div
        style={{
          flex: 1,
          backgroundColor: '#0A0D14',
          padding: '20px 22px',
          fontFamily: FONTS.mono,
          fontSize: 16.5,
          lineHeight: 1.65,
          color: COLORS.textPrimary,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
        }}
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 8 }}>
            <span style={{ color: accentColor, fontWeight: 700 }}>{prompt}</span>
            <span style={{ color: '#FDE68A' }}>{typed}</span>
            {!finished && (
              <span
                style={{
                  display: 'inline-block',
                  width: 9,
                  height: 20,
                  backgroundColor: caretOn ? COLORS.amberLight : 'transparent',
                }}
              />
            )}
          </div>

          {finished && newPrompt && (
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <span style={{ color: COLORS.emerald, fontWeight: 700 }}>{newPrompt}</span>
              <span
                style={{
                  display: 'inline-block',
                  width: 9,
                  height: 20,
                  backgroundColor: caretOn ? COLORS.emerald : 'transparent',
                }}
              />
            </div>
          )}
        </div>

        {clipboardPill && finished && (
          <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
            <div
              style={{
                fontFamily: FONTS.sans,
                fontSize: 13,
                fontWeight: 700,
                padding: '5px 12px',
                borderRadius: 999,
                backgroundColor: COLORS.emeraldBg,
                color: '#34D399',
                border: '1px solid rgba(16, 185, 129, 0.35)',
              }}
            >
              {clipboardPill}
            </div>
          </div>
        )}
      </div>
    </DesktopWindow>
  );
};
