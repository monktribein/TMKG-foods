const { execFileSync } = require('child_process');
const path = require('path');
const os = require('os');
const fs = require('fs');

const chromePath = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const tempProfile = path.join(os.tmpdir(), 'chrome_scroll_' + Date.now());

const indexPath = path.resolve('index.html');
let html = fs.readFileSync(indexPath, 'utf8');

const injection = `
<script>
window.addEventListener('load', () => {
  const before = window.scrollY;
  window.scrollTo(0, 600);
  const after = window.scrollY;
  const docScroll = document.documentElement.scrollTop;
  const bodyScroll = document.body.scrollTop;
  const hScroll = document.documentElement.scrollHeight;
  const bScroll = document.body.scrollHeight;
  const clientH = document.documentElement.clientHeight;
  
  const res = { before, after, docScroll, bodyScroll, hScroll, bScroll, clientH };
  console.log('SCROLL_TEST:' + JSON.stringify(res));
  const div = document.createElement('div');
  div.id = 'SCROLL_RESULT';
  div.textContent = JSON.stringify(res);
  document.body.appendChild(div);
});
</script>
`;

const tempIndex = path.resolve('temp_scroll_test.html');
fs.writeFileSync(tempIndex, html.replace('</body>', injection + '</body>'));

try {
  const out = execFileSync(chromePath, [
    '--headless=new',
    '--no-sandbox',
    '--disable-gpu',
    `--user-data-dir=${tempProfile}`,
    '--virtual-time-budget=2000',
    '--dump-dom',
    path.resolve('temp_scroll_test.html')
  ]).toString();

  const m = out.match(/<div id="SCROLL_RESULT">([\s\S]*?)<\/div>/);
  if (m) {
    console.log('Result:', JSON.parse(m[1]));
  } else {
    console.log('No result div found');
  }
} finally {
  try {
    fs.unlinkSync(tempIndex);
    fs.rmSync(tempProfile, { recursive: true, force: true });
  } catch (e) {}
}
