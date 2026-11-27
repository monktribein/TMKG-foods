const fs = require('fs');
const path = require('path');

const indexPath = path.join(__dirname, '..', 'index.html');
let html = fs.readFileSync(indexPath, 'utf8');

// 1. Update scroll-padding-top to 76px and remove ticker keyframes
html = html.replace('scroll-padding-top:115px;', 'scroll-padding-top:76px;');

const tickerCss = `@keyframes topTicker {
  0% { transform: translateX(0); }
  100% { transform: translateX(-50%); }
}
.animate-ticker {
  display: inline-flex;
  white-space: nowrap;
  animation: topTicker 32s linear infinite;
  will-change: transform;
}
.animate-ticker:hover {
  animation-play-state: paused;
}
`;

html = html.replace(tickerCss, '');

// 2. Remove the top announcement ticker HTML block
const tickerStart = '<!-- TOP RUNNING ANNOUNCEMENT SLIDER (Ticker above Navbar) -->';
const tickerEnd = '<!-- SHORT & CLEAR MAIN NAVBAR -->';

const tStartIndex = html.indexOf(tickerStart);
const tEndIndex = html.indexOf(tickerEnd);

if (tStartIndex !== -1 && tEndIndex !== -1) {
  html = html.substring(0, tStartIndex) + html.substring(tEndIndex);
  console.log('Removed top running announcement ticker HTML.');
} else {
  console.warn('Ticker markers not found!', { tStartIndex, tEndIndex });
}

// 3. Update main top padding from pt-[104px] to pt-16
html = html.replace('class="w-full pt-[104px] bg-paper-base min-h-screen"', 'class="w-full pt-16 bg-paper-base min-h-screen"');

fs.writeFileSync(indexPath, html, 'utf8');
console.log('Successfully removed slider and adjusted layout padding!');
