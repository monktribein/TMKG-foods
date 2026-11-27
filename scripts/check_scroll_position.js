const { execFileSync } = require('child_process');
const path = require('path');
const fs = require('fs');
const os = require('os');

const chromePath = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const tempProfile = path.join(os.tmpdir(), 'chrome_pos_' + Date.now());

const indexPath = path.resolve('index.html');
let html = fs.readFileSync(indexPath, 'utf8');

const injection = `
<script>
window.addEventListener('load', () => {
  const el = document.getElementById('build-tiffin');
  if (el) {
    el.scrollIntoView({ behavior: 'instant', block: 'start' });
    const rect = el.getBoundingClientRect();
    const h2 = el.querySelector('h2');
    const h2Rect = h2 ? h2.getBoundingClientRect() : null;
    const res = {
      sectionTop: rect.top,
      h2Top: h2Rect ? h2Rect.top : null,
      navbarHeight: 64
    };
    const div = document.createElement('div');
    div.id = 'SCROLL_POS_RES';
    div.textContent = JSON.stringify(res);
    document.body.appendChild(div);
  }
});
</script>
`;

const tempIndex = path.resolve('temp_pos.html');
fs.writeFileSync(tempIndex, html.replace('</body>', injection + '</body>'));

try {
  const out = execFileSync(chromePath, [
    '--headless=new',
    '--no-sandbox',
    '--disable-gpu',
    `--user-data-dir=${tempProfile}`,
    '--virtual-time-budget=2000',
    '--dump-dom',
    path.resolve('temp_pos.html')
  ]).toString();

  const m = out.match(/<div id="SCROLL_POS_RES">([\s\S]*?)<\/div>/);
  if (m) {
    console.log('Position Result:', JSON.parse(m[1]));
  }
} finally {
  try {
    fs.unlinkSync(tempIndex);
    fs.rmSync(tempProfile, { recursive: true, force: true });
  } catch (e) {}
}
