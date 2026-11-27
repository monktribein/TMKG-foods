const { execFileSync } = require('child_process');
const path = require('path');
const fs = require('fs');
const os = require('os');

const chromePath = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const outPath = path.resolve('screenshot_tablet_hero.png');
const tempProfile = path.join(os.tmpdir(), 'chrome_headless_' + Date.now());

try {
  execFileSync(chromePath, [
    '--headless=new',
    '--no-sandbox',
    '--disable-gpu',
    '--hide-scrollbars',
    `--user-data-dir=${tempProfile}`,
    `--screenshot=${outPath}`,
    '--window-size=640,1050',
    '--virtual-time-budget=2000',
    'http://localhost:8088/index.html'
  ], { stdio: 'inherit', timeout: 20000 });

  if (fs.existsSync(outPath)) {
    const stats = fs.statSync(outPath);
    console.log('Success! Screenshot size:', stats.size, 'bytes');
  }
} catch (err) {
  console.error('Error running Chrome:', err.message);
} finally {
  try {
    fs.rmSync(tempProfile, { recursive: true, force: true });
  } catch (e) {}
}
