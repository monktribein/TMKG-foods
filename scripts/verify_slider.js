const { spawn } = require('child_process');
const fs = require('fs');
const path = require('path');

const chromePath = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const userDataDir = path.join(__dirname, '..', '.chrome-temp');

// Launch headless Chrome
const chrome = spawn(chromePath, [
  '--headless=new',
  '--remote-debugging-port=9222',
  `--user-data-dir=${userDataDir}`,
  '--window-size=1280,900',
  '--no-sandbox',
  '--disable-gpu',
  'http://localhost:8088/index.html'
]);

async function run() {
  await new Promise(r => setTimeout(r, 2000));

  // Get debug target
  const res = await fetch('http://127.0.0.1:9222/json');
  const targets = await res.json();
  const pageTarget = targets.find(t => t.type === 'page');
  if (!pageTarget) {
    console.error('No page target found');
    chrome.kill();
    process.exit(1);
  }

  const ws = new WebSocket(pageTarget.webSocketDebuggerUrl);

  let id = 1;
  const send = (method, params = {}) => new Promise((resolve) => {
    const reqId = id++;
    const handler = (evt) => {
      const data = JSON.parse(evt.data);
      if (data.id === reqId) {
        ws.removeEventListener('message', handler);
        resolve(data.result);
      }
    };
    ws.addEventListener('message', handler);
    ws.send(JSON.stringify({ id: reqId, method, params }));
  });

  await new Promise(r => ws.addEventListener('open', r));

  // Wait 1.5 seconds for auto-slide to start
  await new Promise(r => setTimeout(r, 1500));

  // Check scrollLeft value at t0
  const eval1 = await send('Runtime.evaluate', {
    expression: `
      (() => {
        const track = document.getElementById('categories-slider-track');
        return {
          scrollLeft: track ? track.scrollLeft : null,
          scrollWidth: track ? track.scrollWidth : null,
          clientWidth: track ? track.clientWidth : null,
          cardCount: track ? track.children.length : 0
        };
      })()
    `,
    returnByValue: true
  });
  console.log('Sample 1 (t=0s):', eval1.result.value);

  // Wait 2 more seconds
  await new Promise(r => setTimeout(r, 2000));

  const eval2 = await send('Runtime.evaluate', {
    expression: `
      (() => {
        const track = document.getElementById('categories-slider-track');
        return {
          scrollLeft: track ? track.scrollLeft : null
        };
      })()
    `,
    returnByValue: true
  });
  console.log('Sample 2 (t=2s):', eval2.result.value);

  // Scroll to Categories section to take a clear visual screenshot
  await send('Runtime.evaluate', {
    expression: `
      const sec = document.getElementById('categories-section') || document.getElementById('categories-slider-track');
      if (sec) sec.scrollIntoView({ behavior: 'instant', block: 'center' });
    `
  });
  await new Promise(r => setTimeout(r, 600));

  // Capture screenshot
  const shot = await send('Page.captureScreenshot', { format: 'png' });
  const outPath = path.join(__dirname, '..', 'screenshot_continuous_slider.png');
  fs.writeFileSync(outPath, Buffer.from(shot.data, 'base64'));
  console.log('Screenshot saved to:', outPath);

  chrome.kill();
  process.exit(0);
}

run().catch(e => {
  console.error(e);
  chrome.kill();
  process.exit(1);
});
