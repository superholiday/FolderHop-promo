import React from 'react';
import { COLORS, FONTS } from '../theme';
import { DesktopWindow } from './DesktopWindow';

interface FileExplorerMockProps {
  title: string;
  currentPath: string;
  items: { name: string; type: 'folder' | 'file'; size?: string; highlighted?: boolean }[];
  active?: boolean;
  width?: number;
  height?: number;
  badge?: string;
  pathFlash?: boolean;
}

const FolderIcon: React.FC<{ color?: string; size?: number }> = ({
  color = '#F59E0B',
  size = 18,
}) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <path
      d="M3 6.5C3 5.12 4.12 4 5.5 4H9.4C10.05 4 10.67 4.28 11.1 4.77L12.3 6.13C12.59 6.45 13 6.64 13.44 6.64H18.5C19.88 6.64 21 7.76 21 9.14V17.5C21 18.88 19.88 20 18.5 20H5.5C4.12 20 3 18.88 3 17.5V6.5Z"
      fill={color}
    />
  </svg>
);

const DocIcon: React.FC<{ size?: number }> = ({ size = 18 }) => (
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

export const FileExplorerMock: React.FC<FileExplorerMockProps> = ({
  title,
  currentPath,
  items,
  active = false,
  width = 740,
  height = 460,
  badge,
  pathFlash = false,
}) => {
  const segments = currentPath.split('\\').filter(Boolean);

  return (
    <DesktopWindow
      title={title}
      badge={badge}
      active={active}
      width={width}
      height={height}
      icon={<FolderIcon size={19} />}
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
        <div style={{ display: 'flex', gap: 6, color: COLORS.textMuted, fontSize: 15 }}>
          <span>←</span>
          <span>→</span>
          <span>↑</span>
        </div>
        <div
          style={{
            flex: 1,
            height: 34,
            borderRadius: 8,
            padding: '0 12px',
            display: 'flex',
            alignItems: 'center',
            gap: 6,
            backgroundColor: pathFlash ? 'rgba(245, 158, 11, 0.16)' : '#0E1017',
            border: `1px solid ${pathFlash ? COLORS.amber : 'rgba(255,255,255,0.1)'}`,
            fontFamily: FONTS.mono,
            fontSize: 13.5,
            color: pathFlash ? COLORS.amberLight : COLORS.textPrimary,
            overflow: 'hidden',
            whiteSpace: 'nowrap',
          }}
        >
          <FolderIcon size={15} />
          {segments.map((seg, i) => (
            <React.Fragment key={`${seg}-${i}`}>
              {i > 0 && <span style={{ color: COLORS.textMuted }}>›</span>}
              <span
                style={{
                  color: i === segments.length - 1 ? COLORS.amberLight : COLORS.textSecondary,
                  fontWeight: i === segments.length - 1 ? 700 : 500,
                }}
              >
                {seg}
              </span>
            </React.Fragment>
          ))}
        </div>
      </div>

      {/* Main Split: Sidebar + File List */}
      <div style={{ flex: 1, display: 'flex', minHeight: 0 }}>
        {/* Quick Access Sidebar */}
        <div
          style={{
            width: 175,
            borderRight: `1px solid ${COLORS.borderSubtle}`,
            backgroundColor: '#151821',
            padding: '12px 10px',
            display: 'flex',
            flexDirection: 'column',
            gap: 4,
          }}
        >
          {['Desktop', 'Downloads', 'Documents', 'Projects (D:)', '2026_Release'].map((nav, idx) => (
            <div
              key={nav}
              style={{
                padding: '7px 10px',
                borderRadius: 7,
                display: 'flex',
                alignItems: 'center',
                gap: 8,
                fontSize: 13,
                color: idx >= 3 ? COLORS.textPrimary : COLORS.textSecondary,
                backgroundColor: idx === 4 ? 'rgba(245, 158, 11, 0.12)' : 'transparent',
                border: idx === 4 ? '1px solid rgba(245, 158, 11, 0.25)' : '1px solid transparent',
              }}
            >
              <FolderIcon size={14} color={idx === 4 ? COLORS.amberLight : '#94A3B8'} />
              <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{nav}</span>
            </div>
          ))}
        </div>

        {/* File List */}
        <div
          style={{
            flex: 1,
            padding: '10px 14px',
            display: 'flex',
            flexDirection: 'column',
            gap: 5,
            backgroundColor: '#191D28',
          }}
        >
          {items.map((item) => (
            <div
              key={item.name}
              style={{
                height: 36,
                padding: '0 12px',
                borderRadius: 8,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                backgroundColor: item.highlighted
                  ? 'rgba(245, 158, 11, 0.16)'
                  : 'rgba(255, 255, 255, 0.02)',
                border: item.highlighted
                  ? '1px solid rgba(245, 158, 11, 0.45)'
                  : '1px solid transparent',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                {item.type === 'folder' ? <FolderIcon size={17} /> : <DocIcon size={17} />}
                <span
                  style={{
                    fontSize: 14,
                    fontWeight: item.highlighted ? 700 : 500,
                    color: item.highlighted ? COLORS.amberLight : COLORS.textPrimary,
                  }}
                >
                  {item.name}
                </span>
              </div>
              <span style={{ fontSize: 12.5, color: COLORS.textMuted, fontFamily: FONTS.mono }}>
                {item.size ?? (item.type === 'folder' ? 'Folder' : '2.4 MB')}
              </span>
            </div>
          ))}
        </div>
      </div>
    </DesktopWindow>
  );
};
