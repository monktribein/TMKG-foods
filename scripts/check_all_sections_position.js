const { execFileSync } = require('child_process');
const path = require('path');
const fs = require('fs');
const os = require('os');

const chromePath = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const tempProfile = path.join(os.tmpdir(), 'chrome_pos_all_' + Date.now());

const indexPath = path.resolve('index.html');
let html = fs.readFileSync(indexPath, 'utf8');

const injection = `
<script>
window.addEventListener('load', () => {
  const sections = ['about-tiffin-service', 'signature-tiffins', 'build-tiffin', 'weekly-plans'];
  const results = {};
  sections.forEach(id => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'instant', block: 'start' });
      results[id] = {
        top: Math.round(el.getBoundingClientRect().top)
      };
    }
  });
  const div = document.createElement('div');
  div.id = 'ALL_SECTIONS_RES';
  div.textContent = JSON.stringify(results);
  document.body.appendChild(div);
});
</script>
`;

const tempIndex = path.resolve('temp_pos_all.html');
fs.writeFileSync(tempIndex, html.replace('</body>', injection + '</body>'));

try {
  const out = execFileSync(chromePath, [
    '--headless=new',
    '--no-sandbox',
    '--disable-gpu',
    `--user-data-dir=${tempProfile}`,
    '--virtual-time-budget=2000',
    '--dump-dom',
    path.resolve('temp_pos_all.html')
  ]).toString();

  const m = out.match(/<div id="ALL_SECTIONS_RES">([\s\S]*?)<\/div>/);
  if (m) {
    console.log('All Sections Results:', JSON.parse(m[1]));
  }
} finally {
  try {
    fs.unlinkSync(tempIndex);
    fs.rmSync(tempProfile, { recursive: true, force: true });
  } catch (e) {}
}
