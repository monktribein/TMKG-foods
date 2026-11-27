const { execFileSync } = require('child_process');
const path = require('path');
const fs = require('fs');
const os = require('os');

const chromePath = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const outPath = path.resolve('screenshot_build_tiffin_scrolled_real.png');
const tempProfile = path.join(os.tmpdir(), 'chrome_build_real_' + Date.now());

// Test scrollIntoView on build-tiffin
const indexPath = path.resolve('index.html');
let html = fs.readFileSync(indexPath, 'utf8');

const injection = `
<script>
window.addEventListener('load', () => {
  const el = document.getElementById('build-tiffin');
  if (el) {
    el.scrollIntoView({ behavior: 'instant', block: 'start' });
  }
});
</script>
`;

const tempIndex = path.resolve('temp_build_scroll.html');
fs.writeFileSync(tempIndex, html.replace('</body>', injection + '</body>'));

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
    'http://localhost:8088/temp_build_scroll.html'
  ], { stdio: 'inherit', timeout: 20000 });
  console.log('Real scrollIntoView screenshot captured.');
} finally {
  try {
    fs.unlinkSync(tempIndex);
    fs.rmSync(tempProfile, { recursive: true, force: true });
  } catch (e) {}
}
