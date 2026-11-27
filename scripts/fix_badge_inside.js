const fs = require('fs');

let html = fs.readFileSync('index.html', 'utf8');

// Replace -top-3.5 with top-3 right-3 inside the card
const oldBadge = `<div class="absolute -top-3.5 right-4 z-20 bg-primary text-white text-xs font-bold px-3.5 py-1.5 rounded-full shadow-md flex items-center gap-1.5 border-2 border-white tracking-wide uppercase">
<span class="material-symbols-outlined text-[15px] text-amber-300">local_fire_department</span>
<span>MOST POPULAR</span>
</div>`;

const newBadge = `<div class="absolute top-3 right-3 z-20 bg-primary text-white text-xs font-bold px-3.5 py-1.5 rounded-full shadow-md flex items-center gap-1.5 border border-white/40 tracking-wider uppercase">
<span class="material-symbols-outlined text-[15px] text-amber-300">local_fire_department</span>
<span>MOST POPULAR</span>
</div>`;

html = html.replace(oldBadge, newBadge);

fs.writeFileSync('index.html', html, 'utf8');
console.log('Successfully positioned MOST POPULAR badge inside the card at top-3 right-3!');
