const { execFileSync } = require('child_process');
const path = require('path');
const os = require('os');
const fs = require('fs');

const chromePath = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const tempProfile = path.join(os.tmpdir(), 'chrome_w_' + Date.now());

// Add a small script right before </body> to log to console
const indexPath = path.resolve('index.html');
let html = fs.readFileSync(indexPath, 'utf8');

const injection = `
<script>
window.addEventListener('load', () => {
  const info = {
    innerWidth: window.innerWidth,
    clientWidth: document.documentElement.clientWidth,
    bodyClientWidth: document.body.clientWidth,
    bodyScrollWidth: document.body.scrollWidth,
    docScrollWidth: document.documentElement.scrollWidth,
  };
  const wide = [];
  document.querySelectorAll('*').forEach(el => {
    if (el.scrollWidth > window.innerWidth + 2) {
      wide.push({
        tag: el.tagName,
        id: el.id,
        cls: (el.className || '').toString().slice(0, 40),
        scrollW: el.scrollWidth,
        clientW: el.clientWidth
      });
    }
  });
  info.wideElements = wide.slice(0, 10);
  const div = document.createElement('div');
  div.id = 'DEBUG_INFO';
  div.textContent = JSON.stringify(info);
  document.body.appendChild(div);
});
</script>
`;

fs.writeFileSync(indexPath, html.replace('</body>', injection + '</body>'));

try {
  const out = execFileSync(chromePath, [
    '--headless=new',
    '--no-sandbox',
    '--disable-gpu',
    `--user-data-dir=${tempProfile}`,
    '--virtual-time-budget=2000',
    '--window-size=414,896',
    '--dump-dom',
    'http://localhost:8088/index.html'
  ]).toString();

  const m = out.match(/<div id="DEBUG_INFO">([\s\S]*?)<\/div>/);
  if (m) {
    console.log('INFO:', JSON.parse(m[1]));
  } else {
    console.log('No debug div found');
  }
} finally {
  // Revert index.html
  fs.writeFileSync(indexPath, html);
  try { fs.rmSync(tempProfile, { recursive: true, force: true }); } catch (e) {}
}
