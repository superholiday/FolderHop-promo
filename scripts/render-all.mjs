import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { bundle } from '@remotion/bundler';
import { renderMedia, selectComposition } from '@remotion/renderer';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const ENTRY = path.join(ROOT, 'src', 'index.ts');
const OUT_DIR = path.join(ROOT, 'out');

function resolveBrowserExecutable() {
  if (process.env.REMOTION_BROWSER_EXECUTABLE) {
    return process.env.REMOTION_BROWSER_EXECUTABLE;
  }
  if (process.platform === 'win32') {
    const winChrome = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
    if (fs.existsSync(winChrome)) return winChrome;
  }
  return undefined;
}

function resolveFfmpegExecutable() {
  if (process.env.FFMPEG_PATH) return process.env.FFMPEG_PATH;
  const remotionDir = path.join(ROOT, 'node_modules', '@remotion');
  const exeName = process.platform === 'win32' ? 'ffmpeg.exe' : 'ffmpeg';
  if (fs.existsSync(remotionDir)) {
    for (const entry of fs.readdirSync(remotionDir)) {
      if (entry.startsWith('compositor-')) {
        const candidate = path.join(remotionDir, entry, exeName);
        if (fs.existsSync(candidate)) return candidate;
      }
    }
  }
  return 'ffmpeg';
}

const BROWSER_EXECUTABLE = resolveBrowserExecutable();
const FFMPEG_EXE = resolveFfmpegExecutable();

fs.mkdirSync(OUT_DIR, { recursive: true });

// Ensure generated WAV audio exists on fresh clones
if (!fs.existsSync(path.join(ROOT, 'public', 'audio', 'bgm-hero.wav'))) {
  console.log('Audio WAV files missing — running scripts/generate-audio.mjs...');
  execFileSync(process.execPath, [path.join(__dirname, 'generate-audio.mjs')], { stdio: 'inherit' });
}

const JOBS = [
  { id: 'HeroPromo-zh', out: 'folderhop-01-hero-zh.mp4', codec: 'h264', crf: 18 },
  { id: 'HeroPromo-en', out: 'folderhop-01-hero-en.mp4', codec: 'h264', crf: 18 },
  { id: 'TerminalPromo-zh', out: 'folderhop-02-terminal-zh.mp4', codec: 'h264', crf: 18 },
  { id: 'TerminalPromo-en', out: 'folderhop-02-terminal-en.mp4', codec: 'h264', crf: 18 },
  { id: 'CrossPlatformPromo-zh', out: 'folderhop-03-crossplatform-zh.mp4', codec: 'h264', crf: 18 },
  { id: 'CrossPlatformPromo-en', out: 'folderhop-03-crossplatform-en.mp4', codec: 'h264', crf: 18 },
  { id: 'ReadmeHotkeyLoop-zh', out: 'readme-hotkey-jump-zh.webm', codec: 'vp9', crf: 28, gif: 'readme-hotkey-jump-zh.gif' },
  { id: 'ReadmeHotkeyLoop-en', out: 'readme-hotkey-jump-en.webm', codec: 'vp9', crf: 28, gif: 'readme-hotkey-jump-en.gif' },
  { id: 'ReadmeAutoSyncLoop-zh', out: 'readme-auto-sync-zh.webm', codec: 'vp9', crf: 28, gif: 'readme-auto-sync-zh.gif' },
  { id: 'ReadmeAutoSyncLoop-en', out: 'readme-auto-sync-en.webm', codec: 'vp9', crf: 28, gif: 'readme-auto-sync-en.gif' },
];

const RESUME = process.argv.includes('--resume');
const ONLY_IDS = process.argv.slice(2).filter((a) => !a.startsWith('--'));

const SELECTED_JOBS =
  ONLY_IDS.length > 0
    ? JOBS.filter((j) => ONLY_IDS.some((prefix) => j.id.startsWith(prefix)))
    : JOBS;

if (SELECTED_JOBS.length === 0) {
  throw new Error(`No matching compositions for prefixes: ${ONLY_IDS.join(', ')}`);
}

console.log('Bundling Remotion project...');
const serveUrl = await bundle({
  entryPoint: ENTRY,
  onProgress: (p) => {
    if (p % 25 === 0) console.log(`  Bundle progress: ${p}%`);
  },
});

for (const job of SELECTED_JOBS) {
  const outPath = path.join(OUT_DIR, job.out);
  if (RESUME && fs.existsSync(outPath) && fs.statSync(outPath).size > 10240) {
    console.log(`\n=== Skipping existing ${job.out} ===`);
  } else {
    console.log(`\n=== Rendering ${job.id} -> ${job.out} ===`);
    const composition = await selectComposition({
      serveUrl,
      id: job.id,
      ...(BROWSER_EXECUTABLE ? { browserExecutable: BROWSER_EXECUTABLE } : {}),
    });

    let lastPct = -1;
    await renderMedia({
      composition,
      serveUrl,
      codec: job.codec,
      crf: job.crf,
      outputLocation: outPath,
      ...(BROWSER_EXECUTABLE ? { browserExecutable: BROWSER_EXECUTABLE } : {}),
      imageFormat: 'jpeg',
      jpegQuality: 92,
      onProgress: ({ progress }) => {
        const pct = Math.floor(progress * 100);
        if (pct >= lastPct + 20) {
          lastPct = pct;
          console.log(`  [${job.id}] ${pct}%`);
        }
      },
    });
    console.log(`  Saved: ${outPath}`);

    if (job.codec === 'vp9') {
      const tmpPath = `${outPath}.tmp.webm`;
      console.log(`  Normalizing ${job.out} for browser VP9 playback (TV-range BT.709, no silent audio)...`);
      execFileSync(
        FFMPEG_EXE,
        [
          '-y',
          '-v',
          'error',
          '-i',
          outPath,
          '-an',
          '-c:v',
          'libvpx-vp9',
          '-b:v',
          '0',
          '-crf',
          String(job.crf),
          '-pix_fmt',
          'yuv420p',
          '-vf',
          'scale=in_range=pc:out_range=tv',
          '-color_range',
          'tv',
          '-colorspace',
          'bt709',
          '-color_primaries',
          'bt709',
          '-color_trc',
          'bt709',
          '-deadline',
          'good',
          '-cpu-used',
          '2',
          '-row-mt',
          '1',
          tmpPath,
        ],
        { stdio: 'inherit' },
      );
      fs.renameSync(tmpPath, outPath);
    }
  }

  if (job.gif) {
    const gifPath = path.join(OUT_DIR, job.gif);
    console.log(`  Converting ${job.out} -> ${job.gif}`);
    execFileSync(
      FFMPEG_EXE,
      [
        '-y',
        '-i',
        outPath,
        '-r',
        '20',
        '-vf',
        'scale=960:-1:flags=lanczos,split[s0][s1];[s0]palettegen=max_colors=192:stats_mode=diff[p];[s1][p]paletteuse=dither=bayer:bayer_scale=4',
        gifPath,
      ],
      { stdio: 'inherit' },
    );
    console.log(`  Saved GIF: ${gifPath}`);
  }
}

console.log('\nAll selected promotional videos and README loops rendered successfully!');
