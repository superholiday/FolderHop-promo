import React from 'react';
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { AnimatedCursor } from '../components/AnimatedCursor';
import { Backdrop } from '../components/Backdrop';
import { FileExplorerMock } from '../components/FileExplorerMock';
import { FolderHopLogo } from '../components/FolderHopLogo';
import { JumpArcOverlay } from '../components/JumpArcOverlay';
import { SaveDialogMock } from '../components/SaveDialogMock';
import { COPY, Locale } from '../i18n';
import { COLORS, FONTS, SPRING_SMOOTH } from '../theme';

interface Props {
  locale: Locale;
}

// 7.5s @ 30fps = 225 frames (1280x720 clean README loop)
export const ReadmeAutoSyncLoop: React.FC<Props> = ({ locale }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = COPY[locale].autoSync;
  const hCopy = COPY[locale].hotkeyJump;
  const pCopy = COPY[locale].pain;
  const rCopy = COPY[locale].readme;

  const explorerBrowsed = frame >= 56 && frame < 208;
  const dialogSynced = frame >= 128 && frame < 208;

  const enterFade = interpolate(frame, [0, 10], [0.7, 1], { extrapolateRight: 'clamp' });
  const loopFade = interpolate(frame, [208, 225], [1, 0.7], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const pillSpring = spring({ frame: Math.max(0, frame - 4), fps, config: SPRING_SMOOTH });

  const cursorX = interpolate(frame, [20, 54, 85, 114], [290, 380, 380, 920], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const cursorY = interpolate(frame, [20, 54, 85, 114], [360, 415, 415, 340], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const clickFrame = frame >= 112 ? 116 : frame >= 54 ? 56 : -999;

  const pathAItems = [
    { name: 'Deliverables', type: 'folder' as const, size: 'Folder' },
    { name: 'Final_PDF', type: 'folder' as const, size: 'Folder', highlighted: !explorerBrowsed },
    { name: 'Drafts', type: 'folder' as const, size: 'Folder' },
    { name: 'Release_Plan.md', type: 'file' as const, size: '42 KB' },
  ];
  const pathBItems = [
    { name: 'Signed_Contract.pdf', type: 'file' as const, size: '3.2 MB', highlighted: explorerBrowsed },
    { name: 'Cover_Page.svg', type: 'file' as const, size: '140 KB' },
    { name: 'Appendix_Charts.xlsx', type: 'file' as const, size: '860 KB' },
    { name: 'Export_Log.txt', type: 'file' as const, size: '12 KB' },
  ];

  return (
    <AbsoluteFill style={{ opacity: Math.min(enterFade, loopFade) }}>
      <Backdrop />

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
            {rCopy.syncLabel}
          </span>
        </div>
        <span style={{ fontFamily: FONTS.mono, fontSize: 14, color: COLORS.textSecondary }}>
          github.com/superholiday/FolderHop
        </span>
      </div>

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
              badge={t.step1}
              currentPath={explorerBrowsed ? t.pathB : t.pathA}
              active={!dialogSynced}
              width={800}
              height={480}
              pathFlash={frame >= 56 && frame < 85}
              items={explorerBrowsed ? pathBItems : pathAItems}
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
              badge={dialogSynced ? t.autoSyncBadge : t.step2}
              currentPath={dialogSynced ? t.pathB : t.pathA}
              fileName={hCopy.fileName}
              fileNameLabel={pCopy.fileNameLabel}
              saveLabel={pCopy.saveBtn}
              cancelLabel={pCopy.cancelBtn}
              active={dialogSynced || frame >= 116}
              width={800}
              height={480}
              justJumped={dialogSynced}
              items={dialogSynced ? pathBItems : pathAItems}
            />
          </div>
        </div>
      </div>

      <div style={{ position: 'absolute', inset: 0, transform: 'scale(0.6667)', transformOrigin: 'top left', pointerEvents: 'none' }}>
        <JumpArcOverlay fromX={520} fromY={360} toX={1400} toY={360} startFrame={116} durationFrames={14} curveOffset={-140} />
      </div>

      <AnimatedCursor x={cursorX} y={cursorY} clickFrame={clickFrame} />
    </AbsoluteFill>
  );
};
