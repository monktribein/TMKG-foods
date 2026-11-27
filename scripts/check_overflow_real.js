const { execFileSync } = require('child_process');
const path = require('path');
const os = require('os');
const fs = require('fs');

const chromePath = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const tempProfile = path.join(os.tmpdir(), 'chrome_check_' + Date.now());

// Write a test page that loads index.html in an iframe with fixed 390px and prints what overflows
const testScript = `
<!DOCTYPE html>
<html>
<body>
<iframe id="testFrame" src="http://localhost:8088/index.html" style="width:390px; height:844px; border:1px solid red;"></iframe>
<div id="output" style="white-space:pre; font-family:monospace;"></div>
<script>
window.onload = () => {
  setTimeout(() => {
    try {
      const frameDoc = document.getElementById('testFrame').contentDocument;
      const body = frameDoc.body;
      const html = frameDoc.documentElement;
      const wide = [];
      frameDoc.querySelectorAll('*').forEach(el => {
        const r = el.getBoundingClientRect();
        if (r.right > 391) {
          wide.push({
            tag: el.tagName,
            id: el.id,
            cls: (el.className || '').toString().slice(0, 60),
            right: Math.round(r.right),
            width: Math.round(r.width)
          });
        }
      });
      const res = 'BODY_SCROLL_W: ' + body.scrollWidth + ' HTML_SCROLL_W: ' + html.scrollWidth + '\\nOVERFLOWING (' + wide.length + '):\\n' +
        wide.slice(0, 15).map(x => x.tag + '#' + x.id + '.' + x.cls + ' -> right=' + x.right + ' w=' + x.width).join('\\n');
      document.getElementById('output').textContent = res;
      console.log(res);
    } catch (e) {
      document.getElementById('output').textContent = 'ERROR: ' + e.message;
    }
  }, 1500);
};
</script>
</body>
</html>
`;

fs.writeFileSync(path.resolve('check_test.html'), testScript);

try {
  const out = execFileSync(chromePath, [
    '--headless=new',
    '--no-sandbox',
    '--disable-gpu',
    `--user-data-dir=${tempProfile}`,
    '--virtual-time-budget=4000',
    '--dump-dom',
    path.resolve('check_test.html')
  ]).toString();
  
  const match = out.match(/BODY_SCROLL_W:[\s\S]*?<\/div>/);
  if (match) {
    console.log(match[0].replace('</div>', ''));
  } else {
    console.log('No match found. Full output length:', out.length);
  }
} catch (e) {
  console.error(e.message);
} finally {
  try {
    fs.unlinkSync(path.resolve('check_test.html'));
    fs.rmSync(tempProfile, { recursive: true, force: true });
  } catch (e) {}
}
