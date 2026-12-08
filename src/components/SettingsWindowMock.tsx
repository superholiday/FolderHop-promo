import React from 'react';
import { SettingsLangSample } from '../i18n';
import { COLORS, FONTS } from '../theme';
import { DesktopWindow } from './DesktopWindow';
import { FolderHopLogo } from './FolderHopLogo';

interface SettingsWindowMockProps {
  sample: SettingsLangSample;
  width?: number;
  height?: number;
  highlightLangDropdown?: boolean;
}

export const SettingsWindowMock: React.FC<SettingsWindowMockProps> = ({
  sample,
  width = 620,
  height = 560,
  highlightLangDropdown = true,
}) => {
  return (
    <DesktopWindow
      title={sample.title}
      active
      width={width}
      height={height}
      icon={<FolderHopLogo size={20} glow={false} />}
    >
      <div
        style={{
          flex: 1,
          backgroundColor: '#1B1F27',
          padding: '16px 20px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          fontFamily: FONTS.sans,
        }}
      >
        {/* Header matching settings_ui.rs */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <FolderHopLogo size={42} glow={false} />
            <div>
              <div style={{ display: 'flex', alignItems: 'baseline', gap: 8 }}>
                <span style={{ fontSize: 22, fontWeight: 800, color: '#F5B234' }}>FolderHop</span>
                <span style={{ fontSize: 13, color: '#A5ADBA' }}>Native Rust</span>
              </div>
              <div style={{ fontSize: 13.5, color: '#A5ADBA', marginTop: 2 }}>{sample.subtitle}</div>
            </div>
          </div>

          {/* Card 1: Shortcut */}
          <div
            style={{
              backgroundColor: '#242830',
              border: '1px solid #383E4A',
              borderRadius: 10,
              padding: '12px 16px',
            }}
          >
            <div style={{ fontSize: 12, fontWeight: 700, color: '#A5ADBA', marginBottom: 8 }}>
              {sample.sectionShortcut}
            </div>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 10 }}>
              <span style={{ fontSize: 14.5, color: COLORS.textPrimary }}>{sample.hotkeyLabel}</span>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <div
                  style={{
                    padding: '6px 14px',
                    borderRadius: 6,
                    backgroundColor: '#2E3440',
                    border: '1px solid #4B5563',
                    fontSize: 13.5,
                    fontWeight: 600,
                    color: COLORS.textPrimary,
                  }}
                >
                  Ctrl+G ({sample.hotkeyHint})
                </div>
                <div
                  style={{
                    padding: '6px 12px',
                    borderRadius: 6,
                    backgroundColor: '#2A2F3A',
                    border: '1px solid #3F4756',
                    fontSize: 13,
                    color: '#CBD5E1',
                  }}
                >
                  {sample.hotkeyReset}
                </div>
              </div>
            </div>
          </div>

          {/* Card 2: Auto-Sync */}
          <div
            style={{
              backgroundColor: '#242830',
              border: '1px solid #383E4A',
              borderRadius: 10,
              padding: '12px 16px',
              display: 'flex',
              flexDirection: 'column',
              gap: 10,
            }}
          >
            <div style={{ fontSize: 12, fontWeight: 700, color: '#A5ADBA' }}>
              {sample.sectionSync}
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <div
                style={{
                  width: 17,
                  height: 17,
                  borderRadius: 4,
                  backgroundColor: '#2563EB',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: 12,
                  fontWeight: 800,
                  color: '#FFF',
                }}
              >
                ✓
              </div>
              <span style={{ fontSize: 14, color: COLORS.textPrimary }}>{sample.returnSync}</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <span style={{ fontSize: 14, color: COLORS.textPrimary }}>{sample.bypassLabel}</span>
              <div
                style={{
                  width: 150,
                  padding: '5px 12px',
                  borderRadius: 6,
                  backgroundColor: '#1E222B',
                  border: '1px solid #4B5563',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  fontSize: 13.5,
                  color: COLORS.textPrimary,
                }}
              >
                <span>Shift</span>
                <span style={{ color: '#94A3B8' }}>▾</span>
              </div>
            </div>
          </div>

          {/* Card 3: General & System */}
          <div
            style={{
              backgroundColor: '#242830',
              border: '1px solid #383E4A',
              borderRadius: 10,
              padding: '12px 16px',
            }}
          >
            <div style={{ fontSize: 12, fontWeight: 700, color: '#A5ADBA', marginBottom: 8 }}>
              {sample.sectionGeneral}
            </div>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <span style={{ fontSize: 14.5, color: COLORS.textPrimary }}>{sample.languageLabel}</span>
              <div
                style={{
                  width: 200,
                  padding: '6px 12px',
                  borderRadius: 6,
                  backgroundColor: highlightLangDropdown ? 'rgba(245, 158, 11, 0.16)' : '#1E222B',
                  border: `1.5px solid ${highlightLangDropdown ? COLORS.amber : '#4B5563'}`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  fontSize: 14,
                  fontWeight: 700,
                  color: highlightLangDropdown ? COLORS.amberLight : COLORS.textPrimary,
                  boxShadow: highlightLangDropdown ? '0 0 18px rgba(245, 158, 11, 0.25)' : undefined,
                }}
              >
                <span>{sample.nativeName}</span>
                <span>▾</span>
              </div>
            </div>
          </div>
        </div>

        {/* Footer matching settings_ui.rs */}
        <div
          style={{
            borderTop: '1px solid #323742',
            paddingTop: 12,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <span style={{ fontSize: 13, color: '#A5ADBA' }}>{sample.openConfigDir}</span>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <div
              style={{
                padding: '6px 14px',
                borderRadius: 6,
                backgroundColor: '#2A2F3A',
                fontSize: 13.5,
                color: COLORS.textPrimary,
              }}
            >
              {sample.btnDefaults}
            </div>
            <div
              style={{
                padding: '6px 14px',
                borderRadius: 6,
                backgroundColor: '#2A2F3A',
                fontSize: 13.5,
                color: COLORS.textPrimary,
              }}
            >
              {sample.btnCancel}
            </div>
            <div
              style={{
                padding: '6px 20px',
                borderRadius: 6,
                backgroundColor: '#2563EB',
                fontSize: 13.5,
                fontWeight: 700,
                color: '#FFFFFF',
              }}
            >
              {sample.btnSave}
            </div>
          </div>
        </div>
      </div>
    </DesktopWindow>
  );
};
