import React from 'react';
import {
  AbsoluteFill,
  Audio,
  Sequence,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import { AnimatedCursor } from '../components/AnimatedCursor';
import { Backdrop } from '../components/Backdrop';
import { FileExplorerMock } from '../components/FileExplorerMock';
import { FolderHopLogo } from '../components/FolderHopLogo';
import { JumpArcOverlay } from '../components/JumpArcOverlay';
import { KeycapBadge } from '../components/KeycapBadge';
import { KineticTitle } from '../components/KineticTitle';
import { OutroCTA } from '../components/OutroCTA';
import { SaveDialogMock } from '../components/SaveDialogMock';
import { TerminalMock } from '../components/TerminalMock';
import { COPY, Locale } from '../i18n';
import { COLORS, FONTS, SPRING_SMOOTH } from '../theme';

interface Props {
  locale: Locale;
}

// 40 seconds @ 60fps = 2400 frames
export const HeroPromo: React.FC<Props> = ({ locale }) => {
  const t = COPY[locale];

  return (
    <AbsoluteFill>
      <Backdrop />

      {/* Master BGM */}
      <Audio src={staticFile('audio/bgm-hero.wav')} volume={0.34} />

      {/* Scene 1: Pain Point (0 - 360) */}
      <Sequence from={0} durationInFrames={360}>
        <PainScene locale={locale} />
        {[65, 110, 155, 200, 245, 290].map((f) => (
          <Sequence key={f} from={f} durationInFrames={18}>
            <Audio src={staticFile('audio/sfx-thud.wav')} volume={0.45} />
          </Sequence>
        ))}
      </Sequence>

      {/* Scene 2: Brand Reveal (360 - 570) */}
      <Sequence from={360} durationInFrames={210}>
        <Sequence from={0} durationInFrames={30}>
          <Audio src={staticFile('audio/sfx-whoosh.wav')} volume={0.4} />
        </Sequence>
        <Sequence from={26} durationInFrames={45}>
          <Audio src={staticFile('audio/sfx-chime.wav')} volume={0.45} />
        </Sequence>
        <RevealScene locale={locale} />
      </Sequence>

      {/* Scene 3: Ctrl+G Instant Jump (570 - 1170) */}
      <Sequence from={570} durationInFrames={600}>
        <Sequence from={0} durationInFrames={30}>
          <Audio src={staticFile('audio/sfx-whoosh.wav')} volume={0.35} />
        </Sequence>
        <Sequence from={165} durationInFrames={20}>
          <Audio src={staticFile('audio/sfx-key.wav')} volume={0.7} />
        </Sequence>
        <Sequence from={172} durationInFrames={35}>
          <Audio src={staticFile('audio/sfx-warp.wav')} volume={0.62} />
        </Sequence>
        <Sequence from={194} durationInFrames={45}>
          <Audio src={staticFile('audio/sfx-chime.wav')} volume={0.55} />
        </Sequence>
        <HotkeyJumpScene locale={locale} />
      </Sequence>

      {/* Scene 4: Click-to-Switch Auto-Sync (1170 - 1680) */}
      <Sequence from={1170} durationInFrames={510}>
        <Sequence from={0} durationInFrames={30}>
          <Audio src={staticFile('audio/sfx-whoosh.wav')} volume={0.35} />
        </Sequence>
        <Sequence from={105} durationInFrames={15}>
          <Audio src={staticFile('audio/sfx-click.wav')} volume={0.55} />
        </Sequence>
        <Sequence from={225} durationInFrames={15}>
          <Audio src={staticFile('audio/sfx-click.wav')} volume={0.55} />
        </Sequence>
        <Sequence from={232} durationInFrames={35}>
          <Audio src={staticFile('audio/sfx-warp.wav')} volume={0.58} />
        </Sequence>
        <Sequence from={252} durationInFrames={45}>
          <Audio src={staticFile('audio/sfx-chime.wav')} volume={0.5} />
        </Sequence>
        <AutoSyncScene locale={locale} />
      </Sequence>

      {/* Scene 5: Terminal Instant cd (1680 - 2040) */}
      <Sequence from={1680} durationInFrames={360}>
        <Sequence from={0} durationInFrames={30}>
          <Audio src={staticFile('audio/sfx-whoosh.wav')} volume={0.35} />
        </Sequence>
        <Sequence from={100} durationInFrames={20}>
          <Audio src={staticFile('audio/sfx-key.wav')} volume={0.7} />
        </Sequence>
        <Sequence from={108} durationInFrames={35}>
          <Audio src={staticFile('audio/sfx-warp.wav')} volume={0.55} />
        </Sequence>
        <Sequence from={142} durationInFrames={45}>
          <Audio src={staticFile('audio/sfx-chime.wav')} volume={0.5} />
        </Sequence>
        <TerminalTeaserScene locale={locale} />
      </Sequence>

      {/* Scene 6: Outro CTA (2040 - 2400) */}
      <Sequence from={2040} durationInFrames={360}>
        <Sequence from={0} durationInFrames={30}>
          <Audio src={staticFile('audio/sfx-whoosh.wav')} volume={0.35} />
        </Sequence>
        <OutroCTA locale={locale} startFrame={0} />
      </Sequence>

      {/* Subtle corner brand watermark (hidden in Reveal & Outro) */}
      <Sequence from={570} durationInFrames={1470}>
        <div
          style={{
            position: 'absolute',
            right: 42,
            bottom: 30,
            display: 'flex',
            alignItems: 'center',
            gap: 10,
            opacity: 0.55,
            fontFamily: FONTS.sans,
          }}
        >
          <FolderHopLogo size={24} glow={false} />
          <span style={{ fontSize: 16, fontWeight: 700, color: COLORS.textSecondary }}>
            {t.brand}
          </span>
        </div>
      </Sequence>
    </AbsoluteFill>
  );
};

const PainScene: React.FC<{ locale: Locale }> = ({ locale }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = COPY[locale].pain;

  const clickFrames = [65, 110, 155, 200, 245, 290];
  let stepIdx = 0;
  for (const cf of clickFrames) {
    if (frame >= cf) stepIdx++;
  }
  const currentPath = `C:\\Users\\Alex\\${t.folders.slice(0, stepIdx + 1).join('\\')}`;
  const enterP = spring({ frame, fps, config: SPRING_SMOOTH });
  const exitOpacity = interpolate(frame, [335, 360], [1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  const cursorX = 770 + Math.sin(frame * 0.14) * 35;
  const cursorY = 530 + (stepIdx % 2) * 38;
  const lastClick = clickFrames.filter((c) => frame >= c).slice(-1)[0] ?? -999;

  return (
    <AbsoluteFill style={{ padding: '72px 96px', opacity: exitOpacity }}>
      <KineticTitle
        kicker={t.kicker}
        title={t.title}
        subtitle={t.subtitle}
        align="center"
        kickerColor={COLORS.rose}
      />

      <div
        style={{
          marginTop: 52,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 56,
          transform: `translateY(${interpolate(enterP, [0, 1], [35, 0])}px)`,
          opacity: enterP,
        }}
      >
        <SaveDialogMock
          title={t.dialogTitle}
          currentPath={currentPath}
          fileName={t.fileName}
          fileNameLabel={t.fileNameLabel}
          saveLabel={t.saveBtn}
          cancelLabel={t.cancelBtn}
          width={860}
          height={470}
          items={[
            { name: t.folders[Math.min(stepIdx + 1, t.folders.length - 1)], type: 'folder' },
            { name: 'Archive_2025', type: 'folder' },
            { name: 'Drafts', type: 'folder' },
            { name: 'Notes.md', type: 'file' },
          ]}
        />

        {/* Click Waste Counter */}
        <div
          style={{
            width: 300,
            padding: '32px 28px',
            borderRadius: 20,
            backgroundColor: 'rgba(244, 63, 94, 0.08)',
            border: '1.5px solid rgba(244, 63, 94, 0.32)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 12,
            fontFamily: FONTS.sans,
          }}
        >
          <span style={{ fontSize: 17, fontWeight: 700, color: '#FDA4AF', letterSpacing: '0.05em' }}>
            {t.clicksLabel}
          </span>
          <span
            style={{
              fontSize: 88,
              fontWeight: 800,
              fontFamily: FONTS.mono,
              color: COLORS.rose,
              lineHeight: 1,
            }}
          >
            {stepIdx * 2}
          </span>
          <span style={{ fontSize: 15, color: COLORS.textSecondary, textAlign: 'center' }}>
            {locale === 'zh' ? '双击 → 展开 → 再双击...' : 'Double-click → wait → repeat...'}
          </span>
        </div>
      </div>

      <AnimatedCursor x={cursorX} y={cursorY} clickFrame={lastClick} />
    </AbsoluteFill>
  );
};

const RevealScene: React.FC<{ locale: Locale }> = ({ locale }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = COPY[locale].reveal;

  const scaleP = spring({ frame, fps, config: SPRING_SMOOTH });
  const exitOpacity = interpolate(frame, [185, 210], [1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  return (
    <AbsoluteFill
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        opacity: exitOpacity,
      }}
    >
      <div style={{ transform: `scale(${interpolate(scaleP, [0, 1], [0.7, 1])})`, opacity: scaleP }}>
        <FolderHopLogo size={170} animateArrow arrowStartFrame={18} glow />
      </div>
      <div style={{ marginTop: 28 }}>
        <KineticTitle kicker={t.kicker} title={t.title} subtitle={t.subtitle} startFrame={10} />
      </div>
    </AbsoluteFill>
  );
};

const HotkeyJumpScene: React.FC<{ locale: Locale }> = ({ locale }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = COPY[locale].hotkeyJump;
  const pCopy = COPY[locale].pain;

  const jumped = frame >= 192;
  const enterP = spring({ frame, fps, config: SPRING_SMOOTH });
  const exitOpacity = interpolate(frame, [570, 600], [1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  const targetItems = [
    { name: 'Assets_HighRes', type: 'folder' as const, size: 'Folder' },
    { name: 'Client_Deliverables', type: 'folder' as const, size: 'Folder', highlighted: true },
    { name: 'v2_Release_Notes.md', type: 'file' as const, size: '18 KB' },
    { name: 'checksums.sha256', type: 'file' as const, size: '2 KB' },
    { name: 'README.pdf', type: 'file' as const, size: '1.1 MB' },
  ];

  return (
    <AbsoluteFill style={{ padding: '56px 76px', opacity: exitOpacity }}>
      <KineticTitle kicker={t.kicker} title={t.title} subtitle={t.subtitle} align="center" />

      <div
        style={{
          marginTop: 48,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 56,
          opacity: enterP,
          transform: `translateY(${interpolate(enterP, [0, 1], [28, 0])}px)`,
        }}
      >
        <FileExplorerMock
          title={t.explorerTitle}
          badge={locale === 'zh' ? '最近访问目录' : 'Active Folder'}
          currentPath={t.targetPath}
          active={!jumped}
          width={800}
          height={480}
          pathFlash={frame >= 170 && frame < 240}
          items={targetItems}
        />

        <SaveDialogMock
          title={t.dialogTitle}
          badge={jumped ? t.jumpedBadge : undefined}
          currentPath={jumped ? t.targetPath : t.defaultPath}
          fileName={t.fileName}
          fileNameLabel={pCopy.fileNameLabel}
          saveLabel={pCopy.saveBtn}
          cancelLabel={pCopy.cancelBtn}
          active
          width={800}
          height={480}
          justJumped={jumped}
          preservedBadge={t.preservedBadge}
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

      {/* Floating Keycap Prompt */}
      <div
        style={{
          position: 'absolute',
          left: '50%',
          bottom: 54,
          transform: 'translateX(-50%)',
          zIndex: 48,
        }}
      >
        <KeycapBadge
          keys={['Ctrl', 'G']}
          pressFrame={165}
          releaseFrame={205}
          scale={1.08}
          label={locale === 'zh' ? 'Windows 默认快捷键（Linux 默认 Alt+G）' : 'Windows Default Hotkey (Alt+G on Linux)'}
        />
      </div>

      {/* Glowing jump arc from Explorer bar to SaveDialog bar */}
      <JumpArcOverlay fromX={580} fromY={365} toX={1380} toY={365} startFrame={172} durationFrames={22} curveOffset={-150} />
    </AbsoluteFill>
  );
};

const AutoSyncScene: React.FC<{ locale: Locale }> = ({ locale }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = COPY[locale].autoSync;
  const hCopy = COPY[locale].hotkeyJump;
  const pCopy = COPY[locale].pain;

  const explorerBrowsed = frame >= 105;
  const dialogSynced = frame >= 250;
  const enterP = spring({ frame, fps, config: SPRING_SMOOTH });
  const exitOpacity = interpolate(frame, [480, 510], [1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  // Cursor moves from Explorer subfolder (left ~560, 560) to Save Dialog (right ~1380, 500)
  const cursorX = interpolate(frame, [40, 100, 150, 220], [420, 540, 540, 1340], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const cursorY = interpolate(frame, [40, 100, 150, 220], [500, 610, 610, 480], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const activeClick = frame >= 220 ? 225 : frame >= 100 ? 105 : -999;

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
    <AbsoluteFill style={{ padding: '56px 76px', opacity: exitOpacity }}>
      <KineticTitle kicker={t.kicker} title={t.title} subtitle={t.subtitle} align="center" />

      <div
        style={{
          marginTop: 48,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 56,
          opacity: enterP,
        }}
      >
        <FileExplorerMock
          title={hCopy.explorerTitle}
          badge={t.step1}
          currentPath={explorerBrowsed ? t.pathB : t.pathA}
          active={!dialogSynced}
          width={800}
          height={470}
          pathFlash={frame >= 105 && frame < 150}
          items={explorerBrowsed ? pathBItems : pathAItems}
        />

        <SaveDialogMock
          title={hCopy.dialogTitle}
          badge={dialogSynced ? t.autoSyncBadge : t.step2}
          currentPath={dialogSynced ? t.pathB : t.pathA}
          fileName={hCopy.fileName}
          fileNameLabel={pCopy.fileNameLabel}
          saveLabel={pCopy.saveBtn}
          cancelLabel={pCopy.cancelBtn}
          active={dialogSynced || frame >= 225}
          width={800}
          height={470}
          justJumped={dialogSynced}
          items={dialogSynced ? pathBItems : pathAItems}
        />
      </div>

      {/* Temporary Shift Bypass Callout */}
      <div
        style={{
          position: 'absolute',
          left: '50%',
          bottom: 52,
          transform: 'translateX(-50%)',
          display: 'flex',
          alignItems: 'center',
          gap: 16,
          padding: '12px 24px',
          borderRadius: 14,
          backgroundColor: 'rgba(17, 20, 28, 0.9)',
          border: '1px solid rgba(255,255,255,0.14)',
          fontFamily: FONTS.sans,
          fontSize: 18,
          fontWeight: 600,
          color: COLORS.textPrimary,
        }}
      >
        <span
          style={{
            padding: '4px 12px',
            borderRadius: 8,
            backgroundColor: '#272D3B',
            border: '1px solid rgba(255,255,255,0.2)',
            fontFamily: FONTS.mono,
            color: COLORS.amberLight,
          }}
        >
          Shift
        </span>
        <span>{t.bypassPill}</span>
      </div>

      <JumpArcOverlay fromX={580} fromY={365} toX={1380} toY={365} startFrame={232} durationFrames={20} curveOffset={-140} />
      <AnimatedCursor x={cursorX} y={cursorY} clickFrame={activeClick} />
    </AbsoluteFill>
  );
};

const TerminalTeaserScene: React.FC<{ locale: Locale }> = ({ locale }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = COPY[locale].terminalTeaser;
  const hCopy = COPY[locale].hotkeyJump;

  const enterP = spring({ frame, fps, config: SPRING_SMOOTH });
  const exitOpacity = interpolate(frame, [330, 360], [1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  return (
    <AbsoluteFill style={{ padding: '56px 76px', opacity: exitOpacity }}>
      <KineticTitle kicker={t.kicker} title={t.title} subtitle={t.subtitle} align="center" />

      <div
        style={{
          marginTop: 52,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 56,
          opacity: enterP,
        }}
      >
        <FileExplorerMock
          title={hCopy.explorerTitle}
          currentPath="D:\Work\quickpos\src\linux"
          active={frame < 100}
          width={760}
          height={440}
          items={[
            { name: 'file_manager.rs', type: 'file', size: '24 KB', highlighted: true },
            { name: 'wayland_gnome.rs', type: 'file', size: '19 KB' },
            { name: 'x11_loop.rs', type: 'file', size: '16 KB' },
            { name: 'uinput.rs', type: 'file', size: '8 KB' },
          ]}
        />

        <TerminalMock
          title="Windows Terminal — PowerShell"
          badge="Auto-Detected: pwsh"
          prompt="PS C:\Users\Alex>"
          command="Set-Location -LiteralPath 'D:\Work\quickpos\src\linux'"
          newPrompt="PS D:\Work\quickpos\src\linux>"
          typeStartFrame={115}
          typeDuration={22}
          width={820}
          height={440}
          clipboardPill={t.clipboardPill}
        />
      </div>

      <div
        style={{
          position: 'absolute',
          left: '50%',
          bottom: 50,
          transform: 'translateX(-50%)',
        }}
      >
        <KeycapBadge keys={['Ctrl', 'G']} pressFrame={100} releaseFrame={140} />
      </div>

      <JumpArcOverlay fromX={560} fromY={360} toX={1380} toY={410} startFrame={106} durationFrames={20} curveOffset={-140} />
    </AbsoluteFill>
  );
};
