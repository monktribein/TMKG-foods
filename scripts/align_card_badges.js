const fs = require('fs');

let html = fs.readFileSync('index.html', 'utf8');

// Card 1 badge update
html = html.replace(
  `<div class="absolute top-0 right-0 bg-paper-subtle text-ink-muted text-label-md font-label-md px-3 py-1 rounded-bl-xl font-mono">
            TIFFIN 01 • 2 COMPARTMENTS
          </div>`,
  `<div class="absolute top-3 right-3 z-10 bg-paper-subtle text-ink-muted text-[11px] font-mono font-bold px-2.5 py-1 rounded-full shadow-xs border border-border-warm">
            TIFFIN 01 • 2 COMPARTMENTS
          </div>`
);

// Card 3 badge update
html = html.replace(
  `<div class="absolute top-0 right-0 bg-hygiene-gold text-on-primary text-label-md font-label-md px-3 py-1 rounded-bl-xl font-bold">
            TIFFIN 03 • ROYAL MAHARAJA
          </div>`,
  `<div class="absolute top-3 right-3 z-10 bg-hygiene-gold text-white text-[11px] font-bold px-2.5 py-1 rounded-full shadow-xs">
            TIFFIN 03 • ROYAL MAHARAJA
          </div>`
);

fs.writeFileSync('index.html', html, 'utf8');
console.log('Successfully aligned all 3 card badges!');
