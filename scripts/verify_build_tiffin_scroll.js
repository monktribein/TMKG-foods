const { execFileSync } = require('child_process');
const path = require('path');
const fs = require('fs');
const os = require('os');

const chromePath = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const outPath = path.resolve('screenshot_build_tiffin_scrolled.png');
const tempProfile = path.join(os.tmpdir(), 'chrome_build_' + Date.now());

try {
  execFileSync(chromePath, [
    '--headless=new',
    '--no-sandbox',
    '--disable-gpu',
    '--hide-scrollbars',
    `--user-data-dir=${tempProfile}`,
    `--screenshot=${outPath}`,
    '--window-size=1280,850',
    '--virtual-time-budget=2000',
    'http://localhost:8088/index.html#build-tiffin'
  ], { stdio: 'inherit', timeout: 20000 });
  console.log('Build Tiffin scrolled screenshot captured successfully.');
} finally {
  try { fs.rmSync(tempProfile, { recursive: true, force: true }); } catch (e) {}
}
