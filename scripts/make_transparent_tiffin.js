const { spawn } = require('child_process');
const fs = require('fs');
const path = require('path');

const chromePath = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const userDataDir = path.join(__dirname, '..', '.chrome-temp-trans');

const chrome = spawn(chromePath, [
  '--headless=new',
  '--remote-debugging-port=9225',
  `--user-data-dir=${userDataDir}`,
  '--no-sandbox',
  '--disable-gpu',
  'http://localhost:8088/index.html'
]);

async function run() {
  await new Promise(r => setTimeout(r, 1500));

  const res = await fetch('http://127.0.0.1:9225/json');
  const targets = await res.json();
  const pageTarget = targets.find(t => t.type === 'page');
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

  // Process image to transparent PNG
  const evalRes = await send('Runtime.evaluate', {
    expression: `
      new Promise((resolve) => {
        const img = new Image();
        img.src = 'images/real-tiffin-3tier.jpg';
        img.onload = () => {
          const c = document.createElement('canvas');
          c.width = img.naturalWidth;
          c.height = img.naturalHeight;
          const ctx = c.getContext('2d');
          ctx.drawImage(img, 0, 0);
          const imgData = ctx.getImageData(0, 0, c.width, c.height);
          const data = imgData.data;
          for (let i = 0; i < data.length; i += 4) {
            const r = data[i], g = data[i+1], b = data[i+2];
            // If near white, fade alpha smoothly
            if (r > 240 && g > 240 && b > 240) {
              const diff = (r + g + b) / 3 - 240;
              data[i + 3] = Math.max(0, Math.round((1 - diff / 15) * 255));
            }
          }
          ctx.putImageData(imgData, 0, 0);
          resolve(c.toDataURL('image/png').split(',')[1]);
        };
      })
    `,
    awaitPromise: true,
    returnByValue: true
  });

  const base64Png = evalRes.result.value;
  const outPath = path.join(__dirname, '..', 'images', 'real-tiffin-3tier.png');
  fs.writeFileSync(outPath, Buffer.from(base64Png, 'base64'));
  console.log('Saved transparent PNG to:', outPath);

  chrome.kill();
  process.exit(0);
}

run().catch(e => {
  console.error(e);
  chrome.kill();
  process.exit(1);
});
