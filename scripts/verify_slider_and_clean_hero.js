const { execFileSync } = require('child_process');
const path = require('path');
const fs = require('fs');
const os = require('os');

const chromePath = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const outPathHero = path.resolve('screenshot_clean_hero.png');
const outPathCategories = path.resolve('screenshot_categories_slider.png');
const tempProfile = path.join(os.tmpdir(), 'chrome_verify_' + Date.now());

// 1. Capture clean Hero without badges
try {
  execFileSync(chromePath, [
    '--headless=new',
    '--no-sandbox',
    '--disable-gpu',
    '--hide-scrollbars',
    `--user-data-dir=${tempProfile}`,
    `--screenshot=${outPathHero}`,
    '--window-size=1280,820',
    '--virtual-time-budget=2000',
    'http://localhost:8088/index.html'
  ], { stdio: 'inherit', timeout: 20000 });
  console.log('Clean Hero screenshot captured.');
} catch (e) {
  console.error('Hero screenshot error:', e.message);
}

// 2. Capture Categories Slider
try {
  execFileSync(chromePath, [
    '--headless=new',
    '--no-sandbox',
    '--disable-gpu',
    '--hide-scrollbars',
    `--user-data-dir=${tempProfile}`,
    `--screenshot=${outPathCategories}`,
    '--window-size=1280,1200',
    '--virtual-time-budget=2000',
    'http://localhost:8088/index.html'
  ], { stdio: 'inherit', timeout: 20000 });
  console.log('Categories slider screenshot captured.');
} catch (e) {
  console.error('Categories screenshot error:', e.message);
} finally {
  try { fs.rmSync(tempProfile, { recursive: true, force: true }); } catch (e) {}
}
