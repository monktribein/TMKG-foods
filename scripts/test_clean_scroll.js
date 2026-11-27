const fs = require('fs');

let testHtml = `<!DOCTYPE html>
<html>
<head>
<style>
@layer base {
  html { scroll-behavior: smooth; }
  html, body { margin: 0; padding: 0; }
}
</style>
</head>
<body style="height: 3000px;">
<h1>Hello</h1>
</body>
</html>`;

// Let's test with Chrome what causes after to be > 0
const { execFileSync } = require('child_process');
const path = require('path');
const os = require('os');
const chromePath = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const tempProfile = path.join(os.tmpdir(), 'chrome_t_' + Date.now());

const injection = `
<script>
window.addEventListener('load', () => {
  window.scrollTo(0, 500);
  const div = document.createElement('div');
  div.id = 'RES';
  div.textContent = JSON.stringify({ scrollY: window.scrollY, top: document.documentElement.scrollTop });
  document.body.appendChild(div);
});
</script>
`;

fs.writeFileSync(path.resolve('t.html'), testHtml.replace('</body>', injection + '</body>'));
const out = execFileSync(chromePath, [
  '--headless=new',
  '--no-sandbox',
  '--virtual-time-budget=2000',
  '--dump-dom',
  path.resolve('t.html')
]).toString();

console.log('Clean html result:', out.match(/<div id="RES">([\s\S]*?)<\/div>/)[1]);
fs.unlinkSync(path.resolve('t.html'));
fs.rmSync(tempProfile, { recursive: true, force: true });
