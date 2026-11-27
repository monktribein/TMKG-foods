const { execFileSync } = require('child_process');
const path = require('path');
const fs = require('fs');

const chromePath = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const outPath = path.resolve('screenshot_photos.png');

console.log('Capturing screenshot of Real Food Photos view...');

// Let's create a temporary test html or evaluate script to click #btn-show-photos
// In Chrome headless, we can load a url or pass a hash/js
const testScript = `
  const fs = require('fs');
  let h = fs.readFileSync('index.html', 'utf8');
  h = h.replace('switchHeroDisplay(\\'3d\\')', 'switchHeroDisplay(\\'photos\\')');
  // make photos visible by default in temporary copy
  h = h.replace('id="hero-3d-view-wrapper" class="relative', 'id="hero-3d-view-wrapper" class="hidden relative');
  h = h.replace('id="hero-photo-gallery-wrapper" class="hidden', 'id="hero-photo-gallery-wrapper" class="flex');
  fs.writeFileSync('index_photos_preview.html', h, 'utf8');
`;
fs.writeFileSync('scripts/make_photo_preview.js', testScript, 'utf8');
require('./make_photo_preview.js');

try {
  execFileSync(chromePath, [
    '--headless=new',
    '--no-sandbox',
    '--disable-gpu',
    `--screenshot=${outPath}`,
    '--window-size=1280,960',
    '--virtual-time-budget=3000',
    'http://localhost:8088/index_photos_preview.html'
  ], { stdio: 'inherit', timeout: 15000 });

  console.log('Done capturing photo view!');
  fs.unlinkSync('index_photos_preview.html');
  fs.unlinkSync('scripts/make_photo_preview.js');
} catch (err) {
  console.error(err);
}
