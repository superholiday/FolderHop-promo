# FolderHop Promo

Programmatic promotional videos, loop GIFs, and WebM demos for [**FolderHop**](https://github.com/superholiday/FolderHop), built with **Remotion (React + TypeScript + SVG)** and synthesized Node.js audio.

## Releases (MP4 · GIF · WebM)

Every release automatically renders and publishes:
- **6 × 1080p60 MP4** (bilingual `zh-CN` & `en`, with synthesized BGM & SFX):
  - `folderhop-01-hero-zh.mp4` / `folderhop-01-hero-en.mp4`
  - `folderhop-02-terminal-zh.mp4` / `folderhop-02-terminal-en.mp4`
  - `folderhop-03-crossplatform-zh.mp4` / `folderhop-03-crossplatform-en.mp4`
- **4 × Seamless GIF** (`960×540` @ 20fps, palette-optimized for GitHub READMEs):
  - `readme-hotkey-jump-zh.gif` / `readme-hotkey-jump-en.gif`
  - `readme-auto-sync-zh.gif` / `readme-auto-sync-en.gif`
- **4 × Browser-Ready WebM** (`1280×720` @ 30fps VP9, TV-range BT.709):
  - `readme-hotkey-jump-zh.webm` / `readme-hotkey-jump-en.webm`
  - `readme-auto-sync-zh.webm` / `readme-auto-sync-en.webm`

Download any asset from [Releases](https://github.com/superholiday/FolderHop-promo/releases), or reference the latest GIFs directly:

```markdown
![Ctrl+G Instant Jump](https://github.com/superholiday/FolderHop-promo/releases/latest/download/readme-hotkey-jump-en.gif)
```

## Local Development

```bash
npm install
npm run audio        # Synthesize BGM & SFX WAVs into public/audio/
npm run studio       # Open Remotion Studio in browser for frame-by-frame preview
npm run render:all   # Render all MP4s, WebMs, and GIFs into out/
```

To render a subset of compositions:

```bash
node scripts/render-all.mjs HeroPromo ReadmeHotkeyLoop
```

## Automated Release Pipeline

Push a version tag (`v*`) or trigger the **Release Promo Media** workflow manually in GitHub Actions:

```bash
git tag v1.0.1
git push origin v1.0.1
```

The CI matrix renders all compositions in parallel on `ubuntu-latest` and publishes all 14 media assets directly to GitHub Releases.

## License

Licensed under the [GNU General Public License v3.0 (GPL-3.0)](LICENSE).
