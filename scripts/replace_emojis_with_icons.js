const fs = require('fs');
const path = require('path');

const indexPath = path.join(__dirname, '..', 'index.html');
let html = fs.readFileSync(indexPath, 'utf8');

// 1. Clean selects (remove emojis from options)
html = html.replace(/<option value="pickup"[^>]*>[\s\S]*?<\/option>/, '<option value="pickup" selected>Store Pickup (Ready in 20 Mins - Free)</option>');
html = html.replace(/<option value="delivery"[^>]*>[\s\S]*?<\/option>/, '<option value="delivery">Doorstep Delivery (Across Birmingham)</option>');

html = html.replace(/<option value="lunch"[^>]*>[\s\S]*?<\/option>/, '<option value="lunch" selected>Lunch Service (11:30 – 14:30)</option>');
html = html.replace(/<option value="dinner"[^>]*>[\s\S]*?<\/option>/, '<option value="dinner">Dinner Service (18:00 – 21:00)</option>');

html = html.replace(/<option value="classic"[^>]*>[\s\S]*?<\/option>/, '<option value="classic" selected>Classic 3-Tier Dabba (£8.99)</option>');
html = html.replace(/<option value="essential"[^>]*>[\s\S]*?<\/option>/, '<option value="essential">Essential 2-Tier Lunch (£6.99)</option>');
html = html.replace(/<option value="royal"[^>]*>[\s\S]*?<\/option>/, '<option value="royal">Royal Maharaja Feast (£11.99)</option>');
html = html.replace(/<option value="jain"[^>]*>[\s\S]*?<\/option>/, '<option value="jain">100% Shuddh Jain Tiffin (£8.99)</option>');
html = html.replace(/<option value="custom"[^>]*>[\s\S]*?<\/option>/, '<option value="custom">Build Your Own Custom Dabba</option>');

console.log('Replaced select option emojis with clean labels.');

// 2. Replace Popular Now emojis with Material Symbols vector icons
const oldTrendingStart = '<!-- Trending Now / Quick Filters (Matching BharatBN\'s \'Trending Now:\' row) -->';
const oldTrendingEnd = '</section>\n\n<!-- ========================================== -->\n<!-- BHARATBN-STYLE CATEGORIES INTERACTIVE SLIDER -->';

const tStart = html.indexOf('<!-- Trending Now / Quick Filters');
const tEnd = html.indexOf('<!-- ========================================== -->\n<!-- BHARATBN-STYLE CATEGORIES INTERACTIVE SLIDER -->');

if (tStart !== -1 && tEnd !== -1) {
  const newTrendingHtml = `<!-- Trending Now / Quick Filters (Clean BharatBN Style with Vector Icons) -->
    <div class="mt-4 flex flex-wrap items-center justify-center gap-2 text-xs">
      <span class="text-slate-500 font-semibold flex items-center gap-1.5 mr-1">
        <span class="material-symbols-outlined text-[16px] text-amber-500">local_fire_department</span>
        <span>Popular Now:</span>
      </span>
      <button onclick="setQuickTiffin('classic')" class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white border border-slate-200 text-slate-700 hover:border-primary hover:text-primary transition-all shadow-2xs font-medium cursor-pointer">
        <span class="material-symbols-outlined text-[15px] text-primary">bento</span>
        <span>Classic 3-Tier (£8.99)</span>
      </button>
      <button onclick="setQuickTiffin('weekly')" class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white border border-slate-200 text-slate-700 hover:border-primary hover:text-primary transition-all shadow-2xs font-medium cursor-pointer">
        <span class="material-symbols-outlined text-[15px] text-indigo-600">school</span>
        <span>Student Weekly (-15%)</span>
      </button>
      <button onclick="setQuickTiffin('essential')" class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white border border-slate-200 text-slate-700 hover:border-primary hover:text-primary transition-all shadow-2xs font-medium cursor-pointer">
        <span class="material-symbols-outlined text-[15px] text-amber-600">restaurant</span>
        <span>Essential Lunch (£6.99)</span>
      </button>
      <button onclick="setQuickTiffin('jain')" class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white border border-slate-200 text-slate-700 hover:border-primary hover:text-primary transition-all shadow-2xs font-medium cursor-pointer">
        <span class="material-symbols-outlined text-[15px] text-emerald-600">spa</span>
        <span>100% Shuddh Jain</span>
      </button>
      <button onclick="setQuickTiffin('pickup')" class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white border border-slate-200 text-slate-700 hover:border-primary hover:text-primary transition-all shadow-2xs font-medium cursor-pointer">
        <span class="material-symbols-outlined text-[15px] text-blue-600">storefront</span>
        <span>20m Park Central Pickup</span>
      </button>
    </div>

  </div>
</section>

`;
  html = html.substring(0, tStart) + newTrendingHtml + html.substring(tEnd);
  console.log('Replaced Trending Now tags with vector Material icons.');
}

// 3. Replace mobile nav contact strip emojis
html = html.replace('<span>📍 48 Alfred Knight Way, B15 2BH</span>', '<span class="flex items-center gap-1"><span class="material-symbols-outlined text-[14px] text-primary">location_on</span><span>48 Alfred Knight Way, B15 2BH</span></span>');
html = html.replace('<span>📞 07557 657304</span>', '<span class="flex items-center gap-1"><span class="material-symbols-outlined text-[14px] text-emerald-600">call</span><span>07557 657304</span></span>');

// 4. Replace 4 pillars emojis in Section 1.5 with crisp Material Symbols
html = html.replace(
  /<div class="w-11 h-11 rounded-full bg-primary\/10 text-primary flex items-center justify-center text-2xl mb-3">\s*🛵\s*<\/div>/,
  `<div class="w-11 h-11 rounded-full bg-primary/10 text-primary flex items-center justify-center mb-3">
          <span class="material-symbols-outlined text-2xl">delivery_dining</span>
        </div>`
);

html = html.replace(
  /<div class="w-11 h-11 rounded-full bg-emerald-100 text-pure-veg-green flex items-center justify-center text-2xl mb-3">\s*🌱\s*<\/div>/,
  `<div class="w-11 h-11 rounded-full bg-emerald-100 text-pure-veg-green flex items-center justify-center mb-3">
          <span class="material-symbols-outlined text-2xl">eco</span>
        </div>`
);

html = html.replace(
  /<div class="w-11 h-11 rounded-full bg-amber-100 text-hygiene-gold flex items-center justify-center text-2xl mb-3">\s*🍱\s*<\/div>/,
  `<div class="w-11 h-11 rounded-full bg-amber-100 text-hygiene-gold flex items-center justify-center mb-3">
          <span class="material-symbols-outlined text-2xl">lunch_dining</span>
        </div>`
);

html = html.replace(
  /<div class="w-11 h-11 rounded-full bg-blue-100 text-blue-700 flex items-center justify-center text-2xl mb-3">\s*🗓️?\s*<\/div>/,
  `<div class="w-11 h-11 rounded-full bg-blue-100 text-blue-700 flex items-center justify-center mb-3">
          <span class="material-symbols-outlined text-2xl">calendar_month</span>
        </div>`
);

fs.writeFileSync(indexPath, html, 'utf8');
console.log('Successfully replaced all emojis with proper vector icons!');
