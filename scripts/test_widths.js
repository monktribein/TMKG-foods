const { execFileSync } = require('child_process');
const path = require('path');
const os = require('os');
const fs = require('fs');

const chromePath = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const tempProfile = path.join(os.tmpdir(), 'chrome_w_' + Date.now());

// We can run chrome with --dump-dom and check the widths with a script injected into index.html temporarily
const indexPath = path.resolve('index.html');
let html = fs.readFileSync(indexPath, 'utf8');

const injection = `
<script>
window.addEventListener('load', () => {
  const sections = document.querySelectorAll('main > div > section, header, footer');
  sections.forEach((sec, i) => {
    console.log('SECTION_' + i + ':' + sec.tagName + '#' + sec.id + '.' + sec.className.slice(0,30) + ' -> scrollW=' + sec.scrollWidth + ' clientW=' + sec.clientWidth);
  });
});
</script>
`;

const tempIndex = path.resolve('temp_index.html');
fs.writeFileSync(tempIndex, html.replace('</body>', injection + '</body>'));

try {
  execFileSync(chromePath, [
    '--headless=new',
    '--no-sandbox',
    '--disable-gpu',
    `--user-data-dir=${tempProfile}`,
    '--virtual-time-budget=2000',
    '--window-size=390,844',
    '--enable-logging=stderr',
    '--v=1',
    'http://localhost:8088/temp_index.html'
  ], { timeout: 10000 });
} catch (e) {
  // Read stderr or chrome_debug.log
} finally {
  try {
    fs.unlinkSync(tempIndex);
    fs.rmSync(tempProfile, { recursive: true, force: true });
  } catch (e) {}
}
