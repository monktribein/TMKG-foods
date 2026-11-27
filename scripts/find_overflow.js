const puppeteer = null; // We can use headless Chrome with --dump-dom or a quick node script
// Let's run chrome with a simple eval script or node
const { execFileSync } = require('child_process');
const path = require('path');
const os = require('os');
const fs = require('fs');

const chromePath = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const tempProfile = path.join(os.tmpdir(), 'chrome_debug_' + Date.now());

// We can run Chrome with a small html script or evaluate via node
const debugHtml = `
<!DOCTYPE html>
<html>
<body>
<iframe id="f" src="http://localhost:8088/index.html" style="width:390px;height:844px;border:none;"></iframe>
<script>
window.onload = () => {
  setTimeout(() => {
    const doc = document.getElementById('f').contentDocument;
    const all = doc.querySelectorAll('*');
    const wide = [];
    all.forEach(el => {
      const rect = el.getBoundingClientRect();
      if (rect.right > 390.5 || rect.width > 390.5) {
        wide.push({ tag: el.tagName, id: el.id, class: el.className, w: rect.width, r: rect.right });
      }
    });
    console.log('WIDE_ELEMENTS:' + JSON.stringify(wide.slice(0, 10)));
  }, 1000);
};
</script>
</body>
</html>
`;

fs.writeFileSync(path.join(__dirname, 'debug_overflow.html'), debugHtml);

try {
  const out = execFileSync(chromePath, [
    '--headless=new',
    '--no-sandbox',
    '--disable-gpu',
    `--user-data-dir=${tempProfile}`,
    '--virtual-time-budget=3000',
    '--window-size=600,1000',
    '--enable-logging=stderr',
    '--v=1',
    path.resolve(__dirname, 'debug_overflow.html')
  ], { timeout: 10000 }).toString();
  console.log(out);
} catch (e) {
  // console.log(e.stdout ? e.stdout.toString() : e.message);
} finally {
  try { fs.rmSync(tempProfile, { recursive: true, force: true }); } catch (e) {}
}
