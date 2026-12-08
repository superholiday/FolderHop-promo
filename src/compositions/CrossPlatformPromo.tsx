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
import { FolderHopLogo } from '../components/FolderHopLogo';
import { KineticTitle } from '../components/KineticTitle';
import { OutroCTA } from '../components/OutroCTA';
import { SettingsWindowMock } from '../components/SettingsWindowMock';
import { COPY, Locale, SETTINGS_SAMPLES } from '../i18n';
import { COLORS, FONTS, SPRING_SMOOTH } from '../theme';

interface Props {
  locale: Locale;
}

// 30 seconds @ 60fps = 1800 frames
export const CrossPlatformPromo: React.FC<Props> = ({ locale }) => {
  const t = COPY[locale];

  return (
    <AbsoluteFill>
      <Backdrop accentColor="rgba(245, 158, 11, 0.14)" secondaryColor="rgba(16, 185, 129, 0.1)" />
      <Audio src={staticFile('audio/bgm-crossplatform.wav')} volume={0.34} />

      {/* Scene 1: Rust Native Metrics (0 - 300) */}
      <Sequence from={0} durationInFrames={300}>
        <Sequence from={25} durationInFrames={45}>
          <Audio src={staticFile('audio/sfx-chime.wav')} volume={0.42} />
        </Sequence>
        <RustMetricsScene locale={locale} />
      </Sequence>

      {/* Scene 2: Windows Full-Spectrum (300 - 720) */}
      <Sequence from={300} durationInFrames={420}>
        <Sequence from={0} durationInFrames={30}>
          <Audio src={staticFile('audio/sfx-whoosh.wav')} volume={0.35} />
        </Sequence>
        <PlatformGridScene locale={locale} mode="windows" duration={420} />
      </Sequence>

      {/* Scene 3: Linux & Xinchuang Matrix (720 - 1140) */}
      <Sequence from={720} durationInFrames={420}>
        <Sequence from={0} durationInFrames={30}>
          <Audio src={staticFile('audio/sfx-whoosh.wav')} volume={0.35} />
        </Sequence>
        <PlatformGridScene locale={locale} mode="linux" duration={420} />
      </Sequence>

      {/* Scene 4: Live 20-Language Settings UI (1140 - 1500) */}
      <Sequence from={1140} durationInFrames={360}>
        <Sequence from={0} durationInFrames={30}>
          <Audio src={staticFile('audio/sfx-whoosh.wav')} volume={0.35} />
        </Sequence>
        {[48, 96, 144, 192, 240, 288].map((f) => (
          <Sequence key={f} from={f} durationInFrames={14}>
            <Audio src={staticFile('audio/sfx-click.wav')} volume={0.45} />
          </Sequence>
        ))}
        <SettingsI18nScene locale={locale} />
      </Sequence>

      {/* Scene 5: Outro CTA (1500 - 1800) */}
      <Sequence from={1500} durationInFrames={300}>
        <Sequence from={0} durationInFrames={30}>
          <Audio src={staticFile('audio/sfx-whoosh.wav')} volume={0.35} />
        </Sequence>
        <OutroCTA locale={locale} startFrame={0} />
      </Sequence>

      <Sequence from={0} durationInFrames={1500}>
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

const RustMetricsScene: React.FC<{ locale: Locale }> = ({ locale }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = COPY[locale].cross;
  const exitOpacity = interpolate(frame, [270, 300], [1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  return (
    <AbsoluteFill style={{ padding: '56px 90px', opacity: exitOpacity }}>
      <KineticTitle kicker={t.archKicker} title={t.archTitle} subtitle={t.archSubtitle} align="center" />

      <div
        style={{
          marginTop: 52,
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: 28,
          maxWidth: 1580,
          marginInline: 'auto',
          width: '100%',
          fontFamily: FONTS.sans,
        }}
      >
        {t.metrics.map((m, idx) => {
          const p = spring({ frame: Math.max(0, frame - idx * 8), fps, config: SPRING_SMOOTH });
          return (
            <div
              key={m.label}
              style={{
                padding: '32px 34px',
                borderRadius: 20,
                backgroundColor: '#131722',
                border: '1px solid rgba(255,255,255,0.1)',
                boxShadow: '0 22px 50px rgba(0,0,0,0.45)',
                opacity: p,
                transform: `translateY(${interpolate(p, [0, 1], [28, 0])}px)`,
                display: 'flex',
                flexDirection: 'column',
                gap: 8,
              }}
            >
              <div
                style={{
                  fontSize: 54,
                  fontWeight: 800,
                  fontFamily: FONTS.mono,
                  background: 'linear-gradient(135deg, #FFFBEB 0%, #FCD34D 55%, #F59E0B 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                }}
              >
                {m.value}
              </div>
              <div style={{ fontSize: 24, fontWeight: 700, color: COLORS.textPrimary }}>{m.label}</div>
              <div style={{ fontSize: 17.5, color: COLORS.textSecondary }}>{m.desc}</div>
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};

const PlatformGridScene: React.FC<{ locale: Locale; mode: 'windows' | 'linux'; duration: number }> = ({
  locale,
  mode,
  duration,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = COPY[locale].cross;

  const kicker = mode === 'windows' ? t.winKicker : t.linuxKicker;
  const title = mode === 'windows' ? t.winTitle : t.linuxTitle;
  const cards = mode === 'windows' ? t.winCards : t.linuxCards;
  const accent = mode === 'windows' ? '#3B82F6' : '#F59E0B';
  const tags =
    mode === 'windows'
      ? ['egui + wgpu', 'Win32 Pure Native', 'PE Subsystem 6.1', 'requireAdministrator']
      : ['X11 + XTest', 'GNOME Wayland ESM', 'glibc 2.28', 'x86_64 & aarch64'];

  const exitOpacity = interpolate(frame, [duration - 30, duration], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill style={{ padding: '56px 90px', opacity: exitOpacity }}>
      <KineticTitle kicker={kicker} title={title} align="center" kickerColor={accent} />

      <div
        style={{
          marginTop: 48,
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: 28,
          maxWidth: 1600,
          marginInline: 'auto',
          width: '100%',
          fontFamily: FONTS.sans,
        }}
      >
        {cards.map((c, idx) => {
          const p = spring({ frame: Math.max(0, frame - idx * 8), fps, config: SPRING_SMOOTH });
          return (
            <div
              key={c.title}
              style={{
                padding: '32px 32px',
                borderRadius: 20,
                backgroundColor: '#121621',
                border: `1.5px solid ${idx === 0 ? `${accent}66` : 'rgba(255,255,255,0.1)'}`,
                boxShadow: '0 22px 52px rgba(0,0,0,0.48)',
                opacity: p,
                transform: `translateY(${interpolate(p, [0, 1], [28, 0])}px)`,
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                gap: 16,
              }}
            >
              <div>
                <div
                  style={{
                    display: 'inline-block',
                    padding: '4px 12px',
                    borderRadius: 999,
                    backgroundColor: `${accent}1E`,
                    border: `1px solid ${accent}55`,
                    color: accent === '#3B82F6' ? '#93C5FD' : COLORS.amberLight,
                    fontFamily: FONTS.mono,
                    fontSize: 13.5,
                    fontWeight: 700,
                    marginBottom: 14,
                  }}
                >
                  {tags[idx]}
                </div>
                <div style={{ fontSize: 30, fontWeight: 800, color: COLORS.textPrimary }}>{c.title}</div>
              </div>
              <div style={{ fontSize: 19, lineHeight: 1.5, color: COLORS.textSecondary }}>{c.sub}</div>
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};

const SettingsI18nScene: React.FC<{ locale: Locale }> = ({ locale }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = COPY[locale].cross;

  // Cycle through authentic repo translations every 48 frames
  const langIdx = Math.min(SETTINGS_SAMPLES.length - 1, Math.floor(frame / 48));
  const currentSample = SETTINGS_SAMPLES[langIdx];

  const enterP = spring({ frame, fps, config: SPRING_SMOOTH });
  const exitOpacity = interpolate(frame, [330, 360], [1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  const all20Codes = [
    'zh-CN', 'zh-TW', 'en', 'ja', 'ko', 'fr', 'de', 'es', 'pt', 'it',
    'ru', 'uk', 'pl', 'nl', 'tr', 'vi', 'th', 'id', 'ar', 'hi',
  ];

  return (
    <AbsoluteFill style={{ padding: '44px 86px', opacity: exitOpacity }}>
      <KineticTitle kicker={t.i18nKicker} title={t.i18nTitle} align="center" />

      <div
        style={{
          marginTop: 34,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 64,
          opacity: enterP,
          transform: `translateY(${interpolate(enterP, [0, 1], [24, 0])}px)`,
        }}
      >
        <SettingsWindowMock sample={currentSample} width={720} height={590} highlightLangDropdown />

        <div
          style={{
            width: 520,
            display: 'flex',
            flexDirection: 'column',
            gap: 20,
            fontFamily: FONTS.sans,
          }}
        >
          <div style={{ fontSize: 22, fontWeight: 700, color: COLORS.textPrimary }}>
            {locale === 'zh' ? '20 种内置界面语言实时切换' : '20 Built-in Languages with Live Preview'}
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
            {all20Codes.map((code) => {
              const isSelected = code === currentSample.code;
              return (
                <div
                  key={code}
                  style={{
                    padding: '8px 14px',
                    borderRadius: 10,
                    fontFamily: FONTS.mono,
                    fontSize: 15,
                    fontWeight: 700,
                    backgroundColor: isSelected ? 'rgba(245, 158, 11, 0.22)' : 'rgba(255,255,255,0.05)',
                    border: `1.5px solid ${isSelected ? COLORS.amber : 'rgba(255,255,255,0.1)'}`,
                    color: isSelected ? COLORS.amberLight : COLORS.textSecondary,
                    boxShadow: isSelected ? '0 0 20px rgba(245, 158, 11, 0.28)' : undefined,
                  }}
                >
                  {code}
                </div>
              );
            })}
          </div>
          <div
            style={{
              marginTop: 8,
              padding: '18px 22px',
              borderRadius: 14,
              backgroundColor: '#131722',
              border: '1px solid rgba(255,255,255,0.1)',
              fontSize: 17,
              lineHeight: 1.55,
              color: COLORS.textSecondary,
            }}
          >
            {locale === 'zh'
              ? '常驻托盘仅占极微内存；双击托盘图标按需拉起设置子进程，关闭即完全释放全部 GPU/渲染资源。'
              : 'Lives quietly in your system tray; spawns the settings UI as an on-demand subprocess and frees all rendering resources on close.'}
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
