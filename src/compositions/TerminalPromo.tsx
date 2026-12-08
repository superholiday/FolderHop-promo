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
import { Backdrop } from '../components/Backdrop';
import { FileExplorerMock } from '../components/FileExplorerMock';
import { FolderHopLogo } from '../components/FolderHopLogo';
import { JumpArcOverlay } from '../components/JumpArcOverlay';
import { KeycapBadge } from '../components/KeycapBadge';
import { KineticTitle } from '../components/KineticTitle';
import { OutroCTA } from '../components/OutroCTA';
import { TerminalMock } from '../components/TerminalMock';
import { COPY, Locale } from '../i18n';
import { COLORS, FONTS, SPRING_SMOOTH } from '../theme';

interface Props {
  locale: Locale;
}

// 24 seconds @ 60fps = 1440 frames
export const TerminalPromo: React.FC<Props> = ({ locale }) => {
  const t = COPY[locale];

  return (
    <AbsoluteFill>
      <Backdrop accentColor="rgba(59, 130, 246, 0.14)" secondaryColor="rgba(245, 158, 11, 0.12)" />
      <Audio src={staticFile('audio/bgm-terminal.wav')} volume={0.34} />

      {/* Scene 1: Hook (0 - 240) */}
      <Sequence from={0} durationInFrames={240}>
        <Sequence from={110} durationInFrames={20}>
          <Audio src={staticFile('audio/sfx-key.wav')} volume={0.7} />
        </Sequence>
        <Sequence from={118} durationInFrames={35}>
          <Audio src={staticFile('audio/sfx-warp.wav')} volume={0.55} />
        </Sequence>
        <Sequence from={155} durationInFrames={45}>
          <Audio src={staticFile('audio/sfx-chime.wav')} volume={0.5} />
        </Sequence>
        <HookScene locale={locale} />
      </Sequence>

      {/* Scene 2: 4-Shell Matrix (240 - 720) */}
      <Sequence from={240} durationInFrames={480}>
        <Sequence from={0} durationInFrames={30}>
          <Audio src={staticFile('audio/sfx-whoosh.wav')} volume={0.35} />
        </Sequence>
        {[85, 165, 245, 325].map((f) => (
          <Sequence key={f} from={f} durationInFrames={20}>
            <Audio src={staticFile('audio/sfx-key.wav')} volume={0.62} />
          </Sequence>
        ))}
        <Sequence from={370} durationInFrames={45}>
          <Audio src={staticFile('audio/sfx-chime.wav')} volume={0.5} />
        </Sequence>
        <MultiShellScene locale={locale} />
      </Sequence>

      {/* Scene 3: Safe Input & Zero Clipboard Pollution (720 - 1080) */}
      <Sequence from={720} durationInFrames={360}>
        <Sequence from={0} durationInFrames={30}>
          <Audio src={staticFile('audio/sfx-whoosh.wav')} volume={0.35} />
        </Sequence>
        <SafeInjectionScene locale={locale} />
      </Sequence>

      {/* Scene 4: Outro CTA (1080 - 1440) */}
      <Sequence from={1080} durationInFrames={360}>
        <Sequence from={0} durationInFrames={30}>
          <Audio src={staticFile('audio/sfx-whoosh.wav')} volume={0.35} />
        </Sequence>
        <OutroCTA locale={locale} startFrame={0} />
      </Sequence>

      <Sequence from={0} durationInFrames={1080}>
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
          <span style={{ fontSize: 16, fontWeight: 700, color: COLORS.textSecondary }}>{t.brand}</span>
        </div>
      </Sequence>
    </AbsoluteFill>
  );
};

const HookScene: React.FC<{ locale: Locale }> = ({ locale }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = COPY[locale].terminal;
  const hCopy = COPY[locale].hotkeyJump;

  const enterP = spring({ frame, fps, config: SPRING_SMOOTH });
  const exitOpacity = interpolate(frame, [215, 240], [1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  return (
    <AbsoluteFill style={{ padding: '56px 76px', opacity: exitOpacity }}>
      <KineticTitle kicker={t.hookKicker} title={t.hookTitle} subtitle={t.hookSubtitle} align="center" />

      <div
        style={{
          marginTop: 52,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 54,
          opacity: enterP,
        }}
      >
        <FileExplorerMock
          title={hCopy.explorerTitle}
          currentPath="D:\Work\quickpos\src\linux"
          active={frame < 110}
          width={760}
          height={440}
          items={[
            { name: 'file_manager.rs', type: 'file', size: '24 KB', highlighted: true },
            { name: 'wayland_gnome.rs', type: 'file', size: '19 KB' },
            { name: 'x11_loop.rs', type: 'file', size: '16 KB' },
            { name: 'mod.rs', type: 'file', size: '4 KB' },
          ]}
        />

        <TerminalMock
          title="Windows Terminal"
          badge="Ctrl+G"
          prompt="PS C:\Users\Alex>"
          command="Set-Location -LiteralPath 'D:\Work\quickpos\src\linux'"
          newPrompt="PS D:\Work\quickpos\src\linux>"
          typeStartFrame={120}
          typeDuration={22}
          width={820}
          height={440}
          clipboardPill={COPY[locale].terminalTeaser.clipboardPill}
        />
      </div>

      <div style={{ position: 'absolute', left: '50%', bottom: 48, transform: 'translateX(-50%)' }}>
        <KeycapBadge keys={['Ctrl', 'G']} pressFrame={110} releaseFrame={148} />
      </div>

      <JumpArcOverlay fromX={560} fromY={360} toX={1380} toY={410} startFrame={115} durationFrames={20} />
    </AbsoluteFill>
  );
};

const MultiShellScene: React.FC<{ locale: Locale }> = ({ locale }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = COPY[locale].terminal;
  const exitOpacity = interpolate(frame, [450, 480], [1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  const triggers = [85, 165, 245, 325];

  return (
    <AbsoluteFill style={{ padding: '50px 84px', opacity: exitOpacity }}>
      <KineticTitle kicker={t.multiKicker} title={t.multiTitle} subtitle={t.multiSubtitle} align="center" />

      <div
        style={{
          marginTop: 42,
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: 28,
          maxWidth: 1680,
          marginInline: 'auto',
          width: '100%',
        }}
      >
        {t.shells.map((sh, idx) => {
          const cardEnter = spring({ frame: Math.max(0, frame - idx * 6), fps, config: SPRING_SMOOTH });
          const startF = triggers[idx];
          const local = frame - startF;
          const prog = interpolate(local, [0, 28], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
          const typed = sh.cmd.slice(0, Math.floor(prog * sh.cmd.length));
          const active = local >= 0 && local < 65;

          return (
            <div
              key={sh.name}
              style={{
                borderRadius: 16,
                backgroundColor: '#12151F',
                border: `1.5px solid ${active ? sh.color : 'rgba(255,255,255,0.1)'}`,
                boxShadow: active ? `0 18px 46px ${sh.color}33` : '0 14px 36px rgba(0,0,0,0.45)',
                padding: '20px 24px',
                display: 'flex',
                flexDirection: 'column',
                gap: 14,
                opacity: cardEnter,
                transform: `translateY(${interpolate(cardEnter, [0, 1], [24, 0])}px)`,
                fontFamily: FONTS.sans,
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                  <span
                    style={{
                      width: 12,
                      height: 12,
                      borderRadius: '50%',
                      backgroundColor: sh.color,
                      boxShadow: `0 0 12px ${sh.color}`,
                    }}
                  />
                  <span style={{ fontSize: 22, fontWeight: 700, color: COLORS.textPrimary }}>{sh.name}</span>
                </div>
                <span
                  style={{
                    fontSize: 13.5,
                    fontWeight: 700,
                    padding: '4px 12px',
                    borderRadius: 999,
                    backgroundColor: 'rgba(255,255,255,0.06)',
                    color: COLORS.amberLight,
                    fontFamily: FONTS.mono,
                  }}
                >
                  {sh.badge} · {sh.hotkey}
                </span>
              </div>

              <div
                style={{
                  backgroundColor: '#090B11',
                  borderRadius: 10,
                  padding: '16px 18px',
                  fontFamily: FONTS.mono,
                  fontSize: 16.5,
                  minHeight: 84,
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'center',
                  gap: 6,
                  border: '1px solid rgba(255,255,255,0.06)',
                }}
              >
                <div>
                  <span style={{ color: sh.color, fontWeight: 700 }}>{sh.prompt} </span>
                  <span style={{ color: '#FDE68A' }}>{typed}</span>
                </div>
                {local >= 32 && (
                  <div style={{ color: COLORS.emerald, fontSize: 14, fontWeight: 700 }}>
                    ✓ {locale === 'zh' ? '已自动切换至目标目录' : 'Directory switched cleanly'}
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};

const SafeInjectionScene: React.FC<{ locale: Locale }> = ({ locale }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = COPY[locale].terminal;

  const p1 = spring({ frame: Math.max(0, frame - 8), fps, config: SPRING_SMOOTH });
  const p2 = spring({ frame: Math.max(0, frame - 18), fps, config: SPRING_SMOOTH });
  const exitOpacity = interpolate(frame, [330, 360], [1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  const linuxTerminals = [
    'GNOME Terminal',
    'MATE Terminal',
    'UKUI / Kylin',
    'Deepin Terminal',
    'Konsole',
    'Alacritty',
    'Kitty',
    'WezTerm',
    'XFCE4 Terminal',
    'QTerminal',
  ];

  return (
    <AbsoluteFill style={{ padding: '64px 96px', opacity: exitOpacity }}>
      <KineticTitle kicker={t.safeKicker} title={t.safeTitle} align="center" />

      <div
        style={{
          marginTop: 54,
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: 36,
          maxWidth: 1620,
          marginInline: 'auto',
          width: '100%',
          fontFamily: FONTS.sans,
        }}
      >
        <div
          style={{
            borderRadius: 22,
            padding: '36px 34px',
            backgroundColor: '#131722',
            border: '1.5px solid rgba(59, 130, 246, 0.35)',
            boxShadow: '0 24px 60px rgba(0,0,0,0.5)',
            opacity: p1,
            transform: `translateY(${interpolate(p1, [0, 1], [30, 0])}px)`,
            display: 'flex',
            flexDirection: 'column',
            gap: 18,
          }}
        >
          <div style={{ fontSize: 15, fontWeight: 700, color: '#60A5FA', letterSpacing: '0.06em' }}>
            WINDOWS · SendInput (KEYEVENTF_UNICODE)
          </div>
          <div style={{ fontSize: 32, fontWeight: 800, color: COLORS.textPrimary }}>{t.winCardTitle}</div>
          <p style={{ margin: 0, fontSize: 20, lineHeight: 1.55, color: COLORS.textSecondary }}>{t.winCardDesc}</p>
          <div
            style={{
              marginTop: 10,
              padding: '16px 20px',
              borderRadius: 12,
              backgroundColor: '#0A0D14',
              border: '1px solid rgba(255,255,255,0.08)',
              fontFamily: FONTS.mono,
              fontSize: 16,
              color: '#34D399',
            }}
          >
            Clipboard before: &quot;API_KEY_SECRET_XYZ&quot;
            <br />
            Clipboard after : &quot;API_KEY_SECRET_XYZ&quot; ✓
          </div>
        </div>

        <div
          style={{
            borderRadius: 22,
            padding: '36px 34px',
            backgroundColor: '#131722',
            border: '1.5px solid rgba(245, 158, 11, 0.38)',
            boxShadow: '0 24px 60px rgba(0,0,0,0.5)',
            opacity: p2,
            transform: `translateY(${interpolate(p2, [0, 1], [30, 0])}px)`,
            display: 'flex',
            flexDirection: 'column',
            gap: 18,
          }}
        >
          <div style={{ fontSize: 15, fontWeight: 700, color: COLORS.amberLight, letterSpacing: '0.06em' }}>
            LINUX · Alt+G · X11 / GNOME Wayland
          </div>
          <div style={{ fontSize: 32, fontWeight: 800, color: COLORS.textPrimary }}>{t.linuxCardTitle}</div>
          <p style={{ margin: 0, fontSize: 20, lineHeight: 1.55, color: COLORS.textSecondary }}>{t.linuxCardDesc}</p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 6 }}>
            {linuxTerminals.map((term) => (
              <span
                key={term}
                style={{
                  padding: '6px 13px',
                  borderRadius: 8,
                  backgroundColor: 'rgba(245, 158, 11, 0.1)',
                  border: '1px solid rgba(245, 158, 11, 0.28)',
                  color: '#FDE68A',
                  fontSize: 14.5,
                  fontWeight: 600,
                }}
              >
                {term}
              </span>
            ))}
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
