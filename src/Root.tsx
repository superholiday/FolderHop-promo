import React from 'react';
import { Composition, Folder } from 'remotion';
import { CrossPlatformPromo } from './compositions/CrossPlatformPromo';
import { HeroPromo } from './compositions/HeroPromo';
import { ReadmeAutoSyncLoop } from './compositions/ReadmeAutoSyncLoop';
import { ReadmeHotkeyLoop } from './compositions/ReadmeHotkeyLoop';
import { TerminalPromo } from './compositions/TerminalPromo';

const HeroPromoZh: React.FC = () => <HeroPromo locale="zh" />;
const HeroPromoEn: React.FC = () => <HeroPromo locale="en" />;
const TerminalPromoZh: React.FC = () => <TerminalPromo locale="zh" />;
const TerminalPromoEn: React.FC = () => <TerminalPromo locale="en" />;
const CrossPlatformPromoZh: React.FC = () => <CrossPlatformPromo locale="zh" />;
const CrossPlatformPromoEn: React.FC = () => <CrossPlatformPromo locale="en" />;
const ReadmeHotkeyLoopZh: React.FC = () => <ReadmeHotkeyLoop locale="zh" />;
const ReadmeHotkeyLoopEn: React.FC = () => <ReadmeHotkeyLoop locale="en" />;
const ReadmeAutoSyncLoopZh: React.FC = () => <ReadmeAutoSyncLoop locale="zh" />;
const ReadmeAutoSyncLoopEn: React.FC = () => <ReadmeAutoSyncLoop locale="en" />;

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Folder name="Videos-ZH">
        <Composition
          id="HeroPromo-zh"
          component={HeroPromoZh}
          durationInFrames={2400}
          fps={60}
          width={1920}
          height={1080}
        />
        <Composition
          id="TerminalPromo-zh"
          component={TerminalPromoZh}
          durationInFrames={1440}
          fps={60}
          width={1920}
          height={1080}
        />
        <Composition
          id="CrossPlatformPromo-zh"
          component={CrossPlatformPromoZh}
          durationInFrames={1800}
          fps={60}
          width={1920}
          height={1080}
        />
      </Folder>

      <Folder name="Videos-EN">
        <Composition
          id="HeroPromo-en"
          component={HeroPromoEn}
          durationInFrames={2400}
          fps={60}
          width={1920}
          height={1080}
        />
        <Composition
          id="TerminalPromo-en"
          component={TerminalPromoEn}
          durationInFrames={1440}
          fps={60}
          width={1920}
          height={1080}
        />
        <Composition
          id="CrossPlatformPromo-en"
          component={CrossPlatformPromoEn}
          durationInFrames={1800}
          fps={60}
          width={1920}
          height={1080}
        />
      </Folder>

      <Folder name="Readme-Loops">
        <Composition
          id="ReadmeHotkeyLoop-zh"
          component={ReadmeHotkeyLoopZh}
          durationInFrames={210}
          fps={30}
          width={1280}
          height={720}
        />
        <Composition
          id="ReadmeHotkeyLoop-en"
          component={ReadmeHotkeyLoopEn}
          durationInFrames={210}
          fps={30}
          width={1280}
          height={720}
        />
        <Composition
          id="ReadmeAutoSyncLoop-zh"
          component={ReadmeAutoSyncLoopZh}
          durationInFrames={225}
          fps={30}
          width={1280}
          height={720}
        />
        <Composition
          id="ReadmeAutoSyncLoop-en"
          component={ReadmeAutoSyncLoopEn}
          durationInFrames={225}
          fps={30}
          width={1280}
          height={720}
        />
      </Folder>
    </>
  );
};
