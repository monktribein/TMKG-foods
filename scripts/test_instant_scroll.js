const fs = require('fs');
const { execFileSync } = require('child_process');
const path = require('path');
const os = require('os');
const chromePath = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const tempProfile = path.join(os.tmpdir(), 'chrome_t_' + Date.now());

const indexPath = path.resolve('index.html');
let html = fs.readFileSync(indexPath, 'utf8');

const injection = `
<script>
window.addEventListener('load', () => {
  window.scrollTo({ top: 500, behavior: 'instant' });
  const div = document.createElement('div');
  div.id = 'INSTANT_RES';
  div.textContent = JSON.stringify({ scrollY: window.scrollY, top: document.documentElement.scrollTop });
  document.body.appendChild(div);
});
</script>
`;

fs.writeFileSync(path.resolve('t_index.html'), html.replace('</body>', injection + '</body>'));
const out = execFileSync(chromePath, [
  '--headless=new',
  '--no-sandbox',
  '--virtual-time-budget=2000',
  '--dump-dom',
  path.resolve('t_index.html')
]).toString();

console.log('Instant scroll result:', out.match(/<div id="INSTANT_RES">([\s\S]*?)<\/div>/)[1]);
fs.unlinkSync(path.resolve('t_index.html'));
try { fs.rmSync(tempProfile, { recursive: true, force: true }); } catch (e) {}
