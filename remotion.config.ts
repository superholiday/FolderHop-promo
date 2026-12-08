import fs from 'node:fs';
import { Config } from '@remotion/cli/config';

Config.setVideoImageFormat('png');
Config.setOverwriteOutput(true);

const winChrome = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const envBrowser = process.env.REMOTION_BROWSER_EXECUTABLE;

if (envBrowser) {
  Config.setBrowserExecutable(envBrowser);
} else if (process.platform === 'win32' && fs.existsSync(winChrome)) {
  Config.setBrowserExecutable(winChrome);
}
