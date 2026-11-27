const { execFileSync } = require('child_process');
const path = require('path');
const fs = require('fs');
const os = require('os');

const chromePath = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const outPath = path.resolve('screenshot_signature.png');
const tempProfile = path.join(os.tmpdir(), 'chrome_headless_' + Date.now());

// Create an evaluate script or use a custom html with scroll
const tempHtmlPath = path.resolve('temp_scroll_test.html');
let html = fs.readFileSync('index.html', 'utf8');
// Inject an auto-scroll on load to see the signature tiffins
html = html.replace('</body>', `<script>
  window.addEventListener('load', () => {
    const el = document.getElementById('signature-tiffins');
    if (el) {
      el.scrollIntoView();
    }
  });
</script></body>`);
fs.writeFileSync(tempHtmlPath, html, 'utf8');

console.log('Capturing signature tiffins with scrollIntoView...');

try {
  execFileSync(chromePath, [
    '--headless=new',
    '--no-sandbox',
    '--disable-gpu',
    `--user-data-dir=${tempProfile}`,
    `--screenshot=${outPath}`,
    '--window-size=1280,950',
    '--virtual-time-budget=2500',
    'http://localhost:8088/temp_scroll_test.html'
  ], { stdio: 'inherit', timeout: 20000 });

  if (fs.existsSync(outPath)) {
    const stats = fs.statSync(outPath);
    console.log('Success! Screenshot size:', stats.size, 'bytes');
  }
} catch (err) {
  console.error(err);
} finally {
  try {
    fs.unlinkSync(tempHtmlPath);
    fs.rmSync(tempProfile, { recursive: true, force: true });
  } catch (e) {}
}
