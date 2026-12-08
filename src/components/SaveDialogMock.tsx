import React from 'react';
import { useCurrentFrame } from 'remotion';
import { COLORS, FONTS } from '../theme';
import { DesktopWindow } from './DesktopWindow';

interface SaveDialogMockProps {
  title: string;
  currentPath: string;
  fileName: string;
  fileNameLabel: string;
  saveLabel: string;
  cancelLabel: string;
  items: { name: string; type: 'folder' | 'file'; size?: string }[];
  active?: boolean;
  width?: number;
  height?: number;
  badge?: string;
  justJumped?: boolean;
  preservedBadge?: string;
  showCaret?: boolean;
}

const FolderIcon: React.FC<{ size?: number }> = ({ size = 17 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <path
      d="M3 6.5C3 5.12 4.12 4 5.5 4H9.4C10.05 4 10.67 4.28 11.1 4.77L12.3 6.13C12.59 6.45 13 6.64 13.44 6.64H18.5C19.88 6.64 21 7.76 21 9.14V17.5C21 18.88 19.88 20 18.5 20H5.5C4.12 20 3 18.88 3 17.5V6.5Z"
      fill="#F59E0B"
    />
  </svg>
);

const DocIcon: React.FC<{ size?: number }> = ({ size = 17 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <path
      d="M6 3.5C6 2.67 6.67 2 7.5 2H14.5L19 6.5V20.5C19 21.33 18.33 22 17.5 22H7.5C6.67 22 6 21.33 6 20.5V3.5Z"
      fill="#334155"
      stroke="#64748B"
      strokeWidth="1.2"
    />
    <path d="M14 2V7H19" fill="#475569" />
  </svg>
);

export const SaveDialogMock: React.FC<SaveDialogMockProps> = ({
  title,
  currentPath,
  fileName,
  fileNameLabel,
  saveLabel,
  cancelLabel,
  items,
  active = true,
  width = 740,
  height = 460,
  badge,
  justJumped = false,
  preservedBadge,
  showCaret = true,
}) => {
  const frame = useCurrentFrame();
  const caretOn = Math.floor(frame / 18) % 2 === 0;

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
            borderRadius: 5,
            background: 'linear-gradient(135deg, #3B82F6, #1D4ED8)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: 11,
            fontWeight: 800,
            color: '#FFF',
          }}
        >
          S
        </div>
      }
    >
      {/* Address Bar */}
      <div
        style={{
          padding: '10px 14px',
          borderBottom: `1px solid ${COLORS.borderSubtle}`,
          display: 'flex',
          alignItems: 'center',
          gap: 10,
          backgroundColor: '#161923',
        }}
      >
        <div
          style={{
            flex: 1,
            height: 36,
            borderRadius: 8,
            padding: '0 12px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            backgroundColor: justJumped ? 'rgba(245, 158, 11, 0.16)' : '#0E1017',
            border: `1.5px solid ${justJumped ? COLORS.amber : 'rgba(255,255,255,0.1)'}`,
            boxShadow: justJumped ? '0 0 22px rgba(245, 158, 11, 0.28)' : undefined,
            fontFamily: FONTS.mono,
            fontSize: 13.5,
            color: justJumped ? COLORS.amberLight : COLORS.textPrimary,
          }}
        >
          <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
            {currentPath}
          </span>
          {justJumped && (
            <span
              style={{
                fontSize: 11.5,
                fontWeight: 700,
                padding: '2px 8px',
                borderRadius: 6,
                backgroundColor: COLORS.amber,
                color: '#111827',
                fontFamily: FONTS.sans,
                flexShrink: 0,
                marginLeft: 8,
              }}
            >
              IFileDialog
            </span>
          )}
        </div>
      </div>

      {/* Directory Listing */}
      <div
        style={{
          flex: 1,
          padding: '10px 14px',
          display: 'flex',
          flexDirection: 'column',
          gap: 5,
          backgroundColor: '#191D28',
          overflow: 'hidden',
        }}
      >
        {items.map((item) => (
          <div
            key={item.name}
            style={{
              height: 34,
              padding: '0 12px',
              borderRadius: 7,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              backgroundColor: 'rgba(255,255,255,0.025)',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              {item.type === 'folder' ? <FolderIcon /> : <DocIcon />}
              <span style={{ fontSize: 13.5, color: COLORS.textPrimary }}>{item.name}</span>
            </div>
            {item.size && (
              <span style={{ fontSize: 12.5, color: COLORS.textMuted, fontFamily: FONTS.mono }}>
                {item.size}
              </span>
            )}
          </div>
        ))}
      </div>

      {/* Bottom Save As Controls */}
      <div
        style={{
          padding: '12px 16px 14px',
          backgroundColor: '#141720',
          borderTop: `1px solid ${COLORS.borderSubtle}`,
          display: 'flex',
          flexDirection: 'column',
          gap: 10,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <span style={{ fontSize: 13.5, color: COLORS.textSecondary, minWidth: 74 }}>
            {fileNameLabel}
          </span>
          <div
            style={{
              flex: 1,
              height: 36,
              borderRadius: 8,
              padding: '0 12px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              backgroundColor: '#0C0F16',
              border: `1.5px solid ${justJumped ? COLORS.emerald : 'rgba(59,130,246,0.55)'}`,
              boxShadow: justJumped ? '0 0 18px rgba(16, 185, 129, 0.22)' : undefined,
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', fontSize: 14, fontWeight: 600, color: COLORS.textPrimary }}>
              <span>{fileName}</span>
              {showCaret && (
                <span
                  style={{
                    display: 'inline-block',
                    width: 2,
                    height: 17,
                    marginLeft: 2,
                    backgroundColor: caretOn ? COLORS.amberLight : 'transparent',
                  }}
                />
              )}
            </div>
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12 }}>
          <div>
            {preservedBadge && justJumped && (
              <span
                style={{
                  fontSize: 12,
                  fontWeight: 700,
                  padding: '4px 11px',
                  borderRadius: 999,
                  backgroundColor: COLORS.emeraldBg,
                  color: '#34D399',
                  border: '1px solid rgba(16, 185, 129, 0.35)',
                  whiteSpace: 'nowrap',
                }}
              >
                {preservedBadge}
              </span>
            )}
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div
            style={{
              padding: '7px 22px',
              borderRadius: 8,
              backgroundColor: COLORS.blueSave,
              color: '#FFFFFF',
              fontSize: 13.5,
              fontWeight: 600,
            }}
          >
            {saveLabel}
          </div>
          <div
            style={{
              padding: '7px 18px',
              borderRadius: 8,
              backgroundColor: 'rgba(255,255,255,0.06)',
              border: '1px solid rgba(255,255,255,0.1)',
              color: COLORS.textSecondary,
              fontSize: 13.5,
              fontWeight: 500,
            }}
          >
            {cancelLabel}
          </div>
          </div>
        </div>
      </div>
    </DesktopWindow>
  );
};
