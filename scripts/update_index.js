const fs = require('fs');

const html = fs.readFileSync('index.html', 'utf8');

// Find start of threejs script (after <div id="threejs-container-ANIMATION_8" style="width:100%;height:100%"></div>)
const startMarker = '<div id="threejs-container-ANIMATION_8" style="width:100%;height:100%"></div>';
const scriptStartMarker = '<script>';
const endMarker = '<!-- STITCH_THREEJS_END:ANIMATION_8 -->';

const startPos = html.indexOf(startMarker);
if (startPos === -1) {
  console.error('Could not find startMarker');
  process.exit(1);
}

const endPos = html.indexOf(endMarker, startPos);
if (endPos === -1) {
  console.error('Could not find endMarker');
  process.exit(1);
}

// Extract the section between startMarker and endMarker
const section = html.substring(startPos, endPos);
console.log('Section length:', section.length);

// Replace the content between startMarker and endMarker with:
// startMarker + '\n<script src="js/hero-3d.js"></script>\n</div>\n'
const newSection = `${startMarker}\n<script src="js/hero-3d.js"></script>\n</div>\n`;

let newHtml = html.substring(0, startPos) + newSection + html.substring(endPos);

// Also update the active button in the hero stage buttons
// Default active should be 'exploded' instead of 'open_lid'
newHtml = newHtml.replace(
  '<button class="px-3 py-1.5 rounded-lg text-label-md font-label-md bg-primary text-on-primary shadow-sm hover:opacity-95 transition-colors flex items-center gap-1" onclick="setTiffinViewState(\'open_lid\', this)" type="button">',
  '<button class="px-3 py-1.5 rounded-lg text-label-md font-label-md bg-paper-subtle text-on-surface hover:bg-surface-container-high transition-colors flex items-center gap-1" onclick="setTiffinViewState(\'open_lid\', this)" type="button">'
);

newHtml = newHtml.replace(
  '<button class="px-3 py-1.5 rounded-lg text-label-md font-label-md bg-paper-subtle text-on-surface hover:bg-surface-container-high transition-colors flex items-center gap-1" onclick="setTiffinViewState(\'exploded\', this)" type="button">',
  '<button class="px-3 py-1.5 rounded-lg text-label-md font-label-md bg-primary text-on-primary shadow-sm hover:opacity-95 transition-colors flex items-center gap-1 active" onclick="setTiffinViewState(\'exploded\', this)" type="button">'
);

fs.writeFileSync('index.html', newHtml, 'utf8');
console.log('Successfully updated index.html!');
