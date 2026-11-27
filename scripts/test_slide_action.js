const { execFileSync } = require('child_process');
const path = require('path');
const fs = require('fs');
const os = require('os');

const chromePath = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const outPath = path.resolve('screenshot_slider_scrolled.png');
const tempProfile = path.join(os.tmpdir(), 'chrome_slide_' + Date.now());

// Inject scroll action on track
const indexPath = path.resolve('index.html');
let html = fs.readFileSync(indexPath, 'utf8');

const injection = `
<script>
window.addEventListener('load', () => {
  setTimeout(() => {
    const track = document.getElementById('categories-slider-track');
    if (track) {
      track.scrollLeft = 580; // Scroll 2 cards to the right
    }
  }, 500);
});
</script>
`;

const tempIndex = path.resolve('temp_slide.html');
fs.writeFileSync(tempIndex, html.replace('</body>', injection + '</body>'));

try {
  execFileSync(chromePath, [
    '--headless=new',
    '--no-sandbox',
    '--disable-gpu',
    '--hide-scrollbars',
    `--user-data-dir=${tempProfile}`,
    `--screenshot=${outPath}`,
    '--window-size=1280,1200',
    '--virtual-time-budget=2000',
    'http://localhost:8088/temp_slide.html'
  ], { stdio: 'inherit', timeout: 20000 });
  console.log('Scrolled slider screenshot captured.');
} finally {
  try {
    fs.unlinkSync(tempIndex);
    fs.rmSync(tempProfile, { recursive: true, force: true });
  } catch (e) {}
}
