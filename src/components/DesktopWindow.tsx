import React from 'react';
import { COLORS, FONTS } from '../theme';

interface DesktopWindowProps {
  title: string;
  badge?: string;
  active?: boolean;
  width: number;
  height: number;
  icon?: React.ReactNode;
  children: React.ReactNode;
  style?: React.CSSProperties;
}

export const DesktopWindow: React.FC<DesktopWindowProps> = ({
  title,
  badge,
  active = false,
  width,
  height,
  icon,
  children,
  style,
}) => {
  return (
    <div
      style={{
        width,
        height,
        borderRadius: 16,
        backgroundColor: COLORS.bgWindow,
        border: `1.5px solid ${active ? COLORS.borderActive : COLORS.borderSubtle}`,
        boxShadow: active
          ? '0 28px 70px rgba(0, 0, 0, 0.65), 0 0 0 1px rgba(245, 158, 11, 0.25), 0 0 42px rgba(245, 158, 11, 0.14)'
          : '0 22px 54px rgba(0, 0, 0, 0.5)',
        overflow: 'hidden',
        display: 'flex',
        flexDirection: 'column',
        fontFamily: FONTS.sans,
        ...style,
      }}
    >
      {/* Window Title Bar */}
      <div
        style={{
          height: 44,
          padding: '0 16px',
          backgroundColor: COLORS.bgWindowHeader,
          borderBottom: `1px solid ${COLORS.borderSubtle}`,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexShrink: 0,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          {icon}
          <span
            style={{
              fontSize: 15,
              fontWeight: 600,
              color: active ? COLORS.textPrimary : COLORS.textSecondary,
            }}
          >
            {title}
          </span>
          {badge && (
            <span
              style={{
                fontSize: 12,
                fontWeight: 600,
                padding: '2px 9px',
                borderRadius: 999,
                backgroundColor: active ? 'rgba(245, 158, 11, 0.18)' : 'rgba(255,255,255,0.07)',
                color: active ? COLORS.amberLight : COLORS.textSecondary,
                border: active ? '1px solid rgba(245,158,11,0.35)' : '1px solid transparent',
              }}
            >
              {badge}
            </span>
          )}
        </div>

        {/* Win11 style window controls */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 14, opacity: 0.6 }}>
          <div style={{ width: 11, height: 1.5, backgroundColor: COLORS.textSecondary }} />
          <div
            style={{
              width: 10,
              height: 10,
              border: `1.5px solid ${COLORS.textSecondary}`,
              borderRadius: 2,
            }}
          />
          <div style={{ fontSize: 16, lineHeight: 1, color: COLORS.textSecondary }}>×</div>
        </div>
      </div>

      {/* Window Content */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', minHeight: 0 }}>
        {children}
      </div>
    </div>
  );
};
