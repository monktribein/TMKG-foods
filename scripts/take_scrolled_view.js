const { execFileSync } = require('child_process');
const path = require('path');
const fs = require('fs');
const os = require('os');

const chromePath = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const outPath = path.resolve('screenshot_page_scrolled_800.png');
const tempProfile = path.join(os.tmpdir(), 'chrome_scrolled_' + Date.now());

// Inject scroll down 800px
const indexPath = path.resolve('index.html');
let html = fs.readFileSync(indexPath, 'utf8');

const injection = `
<script>
window.addEventListener('load', () => {
  window.scrollTo({ top: 800, behavior: 'instant' });
});
</script>
`;

const tempIndex = path.resolve('temp_scrolled_800.html');
fs.writeFileSync(tempIndex, html.replace('</body>', injection + '</body>'));

try {
  execFileSync(chromePath, [
    '--headless=new',
    '--no-sandbox',
    '--disable-gpu',
    `--user-data-dir=${tempProfile}`,
    `--screenshot=${outPath}`,
    '--window-size=1280,900',
    '--virtual-time-budget=2000',
    'http://localhost:8088/temp_scrolled_800.html'
  ], { stdio: 'inherit', timeout: 20000 });
  console.log('Scrolled 800px screenshot captured successfully.');
} finally {
  try {
    fs.unlinkSync(tempIndex);
    fs.rmSync(tempProfile, { recursive: true, force: true });
  } catch (e) {}
}
