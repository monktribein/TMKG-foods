const fs = require('fs');

let html = fs.readFileSync('index.html', 'utf8');

// 1. Add global scroll-padding-top to html/body in style
html = html.replace(
  'html,body{margin:0;padding:0;}',
  'html{scroll-behavior:smooth;scroll-padding-top:115px;}html,body{margin:0;padding:0;}'
);

// 2. Add scroll-mt-28 md:scroll-mt-32 to #signature-tiffins section and generous padding
html = html.replace(
  '<section class="w-full py-space-xl bg-paper-base" id="signature-tiffins">',
  '<section class="w-full py-16 md:py-24 bg-paper-base scroll-mt-28 md:scroll-mt-32" id="signature-tiffins">'
);

// 3. Add scroll-mt to other anchor sections as well
html = html.replace(
  '<section class="w-full py-space-xl bg-surface-container-low" id="build-tiffin">',
  '<section class="w-full py-16 md:py-24 bg-surface-container-low scroll-mt-28 md:scroll-mt-32" id="build-tiffin">'
);

html = html.replace(
  '<section class="w-full py-space-xl bg-surface-container-low" id="weekly-plans">',
  '<section class="w-full py-16 md:py-24 bg-surface-container-low scroll-mt-28 md:scroll-mt-32" id="weekly-plans">'
);

// 4. In the Signature Tiffins 3-tier grid, add pt-6 to give plenty of headroom for lifted cards
html = html.replace(
  '<!-- 3 Tier Grid with distinct physical presentations -->\n<div class="grid grid-cols-1 lg:grid-cols-3 gap-gutter-desktop">',
  '<!-- 3 Tier Grid with distinct physical presentations -->\n<div class="grid grid-cols-1 lg:grid-cols-3 gap-gutter-desktop pt-6">'
);

// 5. Enhance the "MOST POPULAR" badge on TIFFIN 02 (Classic Tiffin)
// Replace the old badge and card header so it sits cleanly and prominently without clipping
const oldCardHeader = `<!-- TIFFIN 02: Classic Tiffin (£8.99) - 4-Compartment Circular Thali Dabba ("Most Popular") -->
<div class="group flex flex-col bg-paper-card rounded-2xl p-space-md shadow-xl hover:shadow-2xl transition-all duration-300 relative overflow-hidden transform lg:-translate-y-2">
<!-- Featured Badge -->
<div class="absolute top-0 right-0 bg-primary text-on-primary text-label-md font-label-md px-4 py-1.5 rounded-bl-xl font-bold flex items-center gap-1">
<span class="material-symbols-outlined text-[14px]">local_fire_department</span>
<span>MOST POPULAR</span>
</div>`;

const newCardHeader = `<!-- TIFFIN 02: Classic Tiffin (£8.99) - 4-Compartment Circular Thali Dabba ("Most Popular") -->
<div class="group flex flex-col bg-paper-card rounded-2xl p-space-md shadow-xl hover:shadow-2xl transition-all duration-300 relative border-2 border-primary/50 transform lg:-translate-y-2">
<!-- Featured Badge (Prominent & Never Hidden) -->
<div class="absolute -top-3.5 right-4 z-20 bg-primary text-white text-xs font-bold px-3.5 py-1.5 rounded-full shadow-md flex items-center gap-1.5 border-2 border-white tracking-wide uppercase">
<span class="material-symbols-outlined text-[15px] text-amber-300">local_fire_department</span>
<span>MOST POPULAR</span>
</div>`;

html = html.replace(oldCardHeader, newCardHeader);

fs.writeFileSync('index.html', html, 'utf8');
console.log('Successfully fixed MOST POPULAR badge and section scroll margins!');
