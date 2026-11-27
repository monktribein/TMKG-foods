const { spawn } = require('child_process');
const fs = require('fs');
const path = require('path');

const chromePath = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const userDataDir = path.join(__dirname, '..', '.chrome-temp-flood');

const chrome = spawn(chromePath, [
  '--headless=new',
  '--remote-debugging-port=9226',
  `--user-data-dir=${userDataDir}`,
  '--no-sandbox',
  '--disable-gpu',
  'http://localhost:8088/index.html'
]);

async function run() {
  await new Promise(r => setTimeout(r, 1500));

  const res = await fetch('http://127.0.0.1:9226/json');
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

  const evalRes = await send('Runtime.evaluate', {
    expression: `
      new Promise((resolve) => {
        const img = new Image();
        img.src = 'images/real-tiffin-3tier.jpg';
        img.onload = () => {
          const w = img.naturalWidth;
          const h = img.naturalHeight;
          const c = document.createElement('canvas');
          c.width = w;
          c.height = h;
          const ctx = c.getContext('2d');
          ctx.drawImage(img, 0, 0);

          const imgData = ctx.getImageData(0, 0, w, h);
          const data = imgData.data;

          // Flood fill from corners
          const visited = new Uint8Array(w * h);
          const queue = [0, w - 1, (h - 1) * w, w * h - 1]; // 4 corners
          for (let q of queue) visited[q] = 1;

          let head = 0;
          while (head < queue.length) {
            const idx = queue[head++];
            const px = idx % w;
            const py = Math.floor(idx / w);
            const pIdx = idx * 4;

            const r = data[pIdx];
            const g = data[pIdx + 1];
            const b = data[pIdx + 2];

            // If it is background white/light grey
            if (r > 215 && g > 215 && b > 215) {
              data[pIdx + 3] = 0; // Transparent!

              // Check 4 neighbors
              const neighbors = [
                px > 0 ? idx - 1 : -1,
                px < w - 1 ? idx + 1 : -1,
                py > 0 ? idx - w : -1,
                py < h - 1 ? idx + w : -1
              ];

              for (let n of neighbors) {
                if (n >= 0 && !visited[n]) {
                  visited[n] = 1;
                  queue.push(n);
                }
              }
            }
          }

          // Soften edges (1px feather)
          for (let y = 1; y < h - 1; y++) {
            for (let x = 1; x < w - 1; x++) {
              const i = (y * w + x) * 4;
              if (data[i + 3] > 0) {
                // Check if any neighbor is transparent
                const nAlpha = [
                  data[((y - 1) * w + x) * 4 + 3],
                  data[((y + 1) * w + x) * 4 + 3],
                  data[(y * w + (x - 1)) * 4 + 3],
                  data[(y * w + (x + 1)) * 4 + 3]
                ];
                if (nAlpha.some(a => a === 0)) {
                  data[i + 3] = 180;
                }
              }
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
  const outPath = path.join(__dirname, '..', 'images', 'real-tiffin-cutout.png');
  fs.writeFileSync(outPath, Buffer.from(base64Png, 'base64'));
  console.log('Saved flood-filled transparent PNG to:', outPath);

  chrome.kill();
  process.exit(0);
}

run().catch(e => {
  console.error(e);
  chrome.kill();
  process.exit(1);
});
