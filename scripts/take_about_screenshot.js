const { execFileSync } = require('child_process');
const path = require('path');
const fs = require('fs');
const os = require('os');

const chromePath = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const outPath = path.resolve('screenshot_about.png');
const tempProfile = path.join(os.tmpdir(), 'chrome_headless_' + Date.now());

const tempHtmlPath = path.resolve('temp_about_test.html');
let html = fs.readFileSync('index.html', 'utf8');
html = html.replace('</body>', `<script>
  window.addEventListener('load', () => {
    const el = document.getElementById('about-tiffin-service');
    if (el) {
      const topPos = el.getBoundingClientRect().top + window.pageYOffset + 240;
      window.scrollTo(0, topPos);
    }
  });
</script></body>`);
fs.writeFileSync(tempHtmlPath, html, 'utf8');

try {
  execFileSync(chromePath, [
    '--headless=new',
    '--no-sandbox',
    '--disable-gpu',
    `--user-data-dir=${tempProfile}`,
    `--screenshot=${outPath}`,
    '--window-size=1280,950',
    '--virtual-time-budget=2000',
    'http://localhost:8088/temp_about_test.html'
  ], { stdio: 'inherit', timeout: 20000 });
} catch (err) {
  // handled
} finally {
  try {
    fs.unlinkSync(tempHtmlPath);
    fs.rmSync(tempProfile, { recursive: true, force: true });
  } catch (e) {}
}
