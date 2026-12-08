import React from 'react';
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { Backdrop } from '../components/Backdrop';
import { FileExplorerMock } from '../components/FileExplorerMock';
import { FolderHopLogo } from '../components/FolderHopLogo';
import { JumpArcOverlay } from '../components/JumpArcOverlay';
import { KeycapBadge } from '../components/KeycapBadge';
import { SaveDialogMock } from '../components/SaveDialogMock';
import { COPY, Locale } from '../i18n';
import { COLORS, FONTS, SPRING_SMOOTH } from '../theme';

interface Props {
  locale: Locale;
}

// 7s @ 30fps = 210 frames (1280x720 clean README loop)
export const ReadmeHotkeyLoop: React.FC<Props> = ({ locale }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const hCopy = COPY[locale].hotkeyJump;
  const pCopy = COPY[locale].pain;
  const rCopy = COPY[locale].readme;

  const jumped = frame >= 82 && frame < 192;
  const enterFade = interpolate(frame, [0, 10], [0.7, 1], { extrapolateRight: 'clamp' });
  const loopFade = interpolate(frame, [192, 210], [1, 0.7], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  const pillSpring = spring({ frame: Math.max(0, frame - 4), fps, config: SPRING_SMOOTH });

  const targetItems = [
    { name: 'Assets_HighRes', type: 'folder' as const, size: 'Folder' },
    { name: 'Client_Deliverables', type: 'folder' as const, size: 'Folder', highlighted: true },
    { name: 'v2_Release_Notes.md', type: 'file' as const, size: '18 KB' },
    { name: 'README.pdf', type: 'file' as const, size: '1.1 MB' },
  ];

  return (
    <AbsoluteFill style={{ opacity: Math.min(enterFade, loopFade) }}>
      <Backdrop />

      {/* Top compact header bar */}
      <div
        style={{
          position: 'absolute',
          top: 24,
          left: 40,
          right: 40,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          fontFamily: FONTS.sans,
          opacity: pillSpring,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <FolderHopLogo size={36} glow={false} />
          <span style={{ fontSize: 22, fontWeight: 800, color: COLORS.textPrimary }}>FolderHop</span>
          <span
            style={{
              padding: '4px 14px',
              borderRadius: 999,
              backgroundColor: 'rgba(245, 158, 11, 0.14)',
              border: '1px solid rgba(245, 158, 11, 0.35)',
              color: COLORS.amberLight,
              fontSize: 15,
              fontWeight: 700,
            }}
          >
            {rCopy.hotkeyLabel}
          </span>
        </div>
        <span style={{ fontFamily: FONTS.mono, fontSize: 14, color: COLORS.textSecondary }}>
          github.com/superholiday/FolderHop
        </span>
      </div>

      {/* Scaled 1920-coordinate stage inside 1280x720 */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 32,
          paddingTop: 28,
        }}
      >
        <div
          style={{
            width: 576,
            height: 360,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <div style={{ transform: 'scale(0.72)', transformOrigin: 'center center', flexShrink: 0 }}>
            <FileExplorerMock
              title={hCopy.explorerTitle}
              currentPath={hCopy.targetPath}
              active={!jumped}
              width={800}
              height={480}
              pathFlash={frame >= 65 && frame < 110}
              items={targetItems}
            />
          </div>
        </div>

        <div
          style={{
            width: 576,
            height: 360,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <div style={{ transform: 'scale(0.72)', transformOrigin: 'center center', flexShrink: 0 }}>
            <SaveDialogMock
              title={hCopy.dialogTitle}
              badge={jumped ? hCopy.jumpedBadge : undefined}
              currentPath={jumped ? hCopy.targetPath : hCopy.defaultPath}
              fileName={hCopy.fileName}
              fileNameLabel={pCopy.fileNameLabel}
              saveLabel={pCopy.saveBtn}
              cancelLabel={pCopy.cancelBtn}
              active
              width={800}
              height={480}
              justJumped={jumped}
              preservedBadge={hCopy.preservedBadge}
              items={
                jumped
                  ? targetItems
                  : [
                      { name: 'My Music', type: 'folder', size: 'Folder' },
                      { name: 'My Pictures', type: 'folder', size: 'Folder' },
                      { name: 'Old_Notes.txt', type: 'file', size: '4 KB' },
                    ]
              }
            />
          </div>
        </div>
      </div>

      <div style={{ position: 'absolute', left: '50%', bottom: 26, transform: 'translateX(-50%) scale(0.84)' }}>
        <KeycapBadge keys={['Ctrl', 'G']} pressFrame={64} releaseFrame={96} />
      </div>

      {/* Arc scaled for 1280x720 */}
      <div style={{ position: 'absolute', inset: 0, transform: 'scale(0.6667)', transformOrigin: 'top left', pointerEvents: 'none' }}>
        <JumpArcOverlay fromX={520} fromY={360} toX={1400} toY={360} startFrame={68} durationFrames={16} curveOffset={-140} />
      </div>
    </AbsoluteFill>
  );
};
