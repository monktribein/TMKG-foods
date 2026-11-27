const fs = require('fs');
const path = require('path');

const indexPath = path.join(__dirname, '..', 'index.html');
let html = fs.readFileSync(indexPath, 'utf8');

// 1. Remove "Pure Veg" badge in navbar
const oldNavBrand = `<div class="flex items-center gap-1.5">
            <span class="font-serif font-bold text-sm sm:text-base md:text-lg text-primary tracking-tight leading-none truncate">TMKG Tiffin Express</span>
            <span class="hidden sm:inline-flex items-center gap-1 text-[10px] font-bold text-pure-veg-green bg-green-50 px-2 py-0.5 rounded-full border border-green-200 shrink-0">
              <span class="w-1.5 h-1.5 rounded-full bg-pure-veg-green"></span> Pure Veg
            </span>
          </div>`;

const newNavBrand = `<div class="flex items-center gap-1.5">
            <span class="font-serif font-bold text-base md:text-lg text-primary tracking-tight leading-none truncate">TMKG Tiffin Express</span>
          </div>`;

if (html.includes(oldNavBrand)) {
  html = html.replace(oldNavBrand, newNavBrand);
  console.log('Removed Pure Veg badge from navbar.');
} else {
  // Regex fallback
  html = html.replace(/<span class="hidden sm:inline-flex items-center gap-1 text-\[10px\] font-bold text-pure-veg-green[\s\S]*?Pure Veg\s*<\/span>\s*<\/span>/, '');
  console.log('Regex applied for navbar Pure Veg badge.');
}

// 2. Remove top identity pill in Hero section
const pillRegex = /<!-- Top Identity Pill \(Exact BharatBN Directory Style\) -->\s*<div class="inline-flex items-center justify-center[\s\S]*?<\/div>/;
if (pillRegex.test(html)) {
  html = html.replace(pillRegex, '');
  console.log('Removed top identity pill from Hero section.');
} else {
  console.warn('Top identity pill not found via regex.');
}

// 3. Replace Categories section with a True Interactive Horizontal Slider
const catSecStart = '<!-- ========================================== -->\n<!-- BHARATBN-STYLE CATEGORIES SECTION -->\n<!-- ========================================== -->';
const catSecEnd = '<!-- Section 1.5: About Our Service & How Ordering Works (Explaining what this website is related to) -->';

const catStartIdx = html.indexOf(catSecStart);
const catEndIdx = html.indexOf(catSecEnd);

if (catStartIdx === -1 || catEndIdx === -1) {
  console.error('Could not locate Categories section!', { catStartIdx, catEndIdx });
  process.exit(1);
}

const newCategoriesSlider = `<!-- ========================================== -->
<!-- BHARATBN-STYLE CATEGORIES INTERACTIVE SLIDER -->
<!-- ========================================== -->
<section class="w-full py-10 bg-white border-b border-border-warm/60">
  <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    
    <!-- Header with Underline Accent and Slide Controls -->
    <div class="flex items-center justify-between mb-6 pb-2 border-b border-slate-100 flex-wrap gap-4">
      <div>
        <h2 class="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">Categories</h2>
        <div class="h-1 w-12 bg-primary rounded-full mt-1.5"></div>
      </div>

      <!-- Slide Navigation Arrows & Menu Link -->
      <div class="flex items-center gap-3">
        <!-- Interactive Slide Buttons (Slide Left / Right) -->
        <div class="flex items-center gap-2">
          <button onclick="slideCategories(-1)" aria-label="Slide Left" class="w-9 h-9 rounded-full bg-white border border-slate-200 text-slate-700 hover:bg-slate-50 hover:border-primary hover:text-primary flex items-center justify-center shadow-xs transition-all active:scale-90 cursor-pointer">
            <span class="material-symbols-outlined text-[20px]">chevron_left</span>
          </button>
          <button onclick="slideCategories(1)" aria-label="Slide Right" class="w-9 h-9 rounded-full bg-white border border-slate-200 text-slate-700 hover:bg-slate-50 hover:border-primary hover:text-primary flex items-center justify-center shadow-xs transition-all active:scale-90 cursor-pointer">
            <span class="material-symbols-outlined text-[20px]">chevron_right</span>
          </button>
        </div>

        <a href="#signature-tiffins" class="text-xs sm:text-sm font-bold text-primary hover:underline flex items-center gap-1 group ml-1">
          <span>View Full Menu</span>
          <span class="material-symbols-outlined text-[16px] group-hover:translate-x-1 transition-transform">arrow_forward</span>
        </a>
      </div>
    </div>

    <!-- Interactive Touch & Mouse Draggable Horizontal Slider Track -->
    <div id="categories-slider-track" class="flex gap-4 overflow-x-auto scroll-smooth snap-x snap-mandatory pb-4 pt-1 px-1 cursor-grab active:cursor-grabbing select-none" style="scrollbar-width: thin; scrollbar-color: #cbd5e1 transparent;">
      
      <!-- Slide 1: Daily 3-Tier Dabba -->
      <a href="#signature-tiffins" class="w-[260px] sm:w-[280px] shrink-0 snap-start group relative rounded-2xl overflow-hidden shadow-sm hover:shadow-md border border-slate-200/80 bg-paper-card transition-all flex flex-col">
        <div class="relative h-40 overflow-hidden bg-slate-100">
          <img src="images/curry-tier.jpg" alt="Daily 3-Tier Tiffin" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 pointer-events-none"/>
          <div class="absolute inset-0 bg-gradient-to-t from-black/75 via-black/25 to-transparent"></div>
          <span class="absolute top-2 left-2 bg-primary text-white text-[10px] font-bold px-2 py-0.5 rounded shadow-xs">Most Popular</span>
          <div class="absolute bottom-2.5 left-2.5 right-2.5 text-white">
            <h3 class="font-bold text-base leading-tight drop-shadow-xs">Daily 3-Tier Dabba</h3>
            <p class="text-[11px] text-white/85 font-medium">From £8.99 • Complete Meal</p>
          </div>
        </div>
        <div class="p-3 bg-white flex items-center justify-between text-xs text-slate-600 font-medium">
          <span>Phulkas + 2 Sabzis + Dal</span>
          <span class="text-primary font-bold">Order →</span>
        </div>
      </a>

      <!-- Slide 2: Build Your Own Dabba -->
      <a href="#build-tiffin" class="w-[260px] sm:w-[280px] shrink-0 snap-start group relative rounded-2xl overflow-hidden shadow-sm hover:shadow-md border border-slate-200/80 bg-paper-card transition-all flex flex-col">
        <div class="relative h-40 overflow-hidden bg-slate-100">
          <img src="images/phulkas-tier.jpg" alt="Build Your Own Tiffin" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 pointer-events-none"/>
          <div class="absolute inset-0 bg-gradient-to-t from-black/75 via-black/25 to-transparent"></div>
          <span class="absolute top-2 left-2 bg-amber-600 text-white text-[10px] font-bold px-2 py-0.5 rounded shadow-xs">Custom</span>
          <div class="absolute bottom-2.5 left-2.5 right-2.5 text-white">
            <h3 class="font-bold text-base leading-tight drop-shadow-xs">Build Your Dabba</h3>
            <p class="text-[11px] text-white/85 font-medium">100% Personalised</p>
          </div>
        </div>
        <div class="p-3 bg-white flex items-center justify-between text-xs text-slate-600 font-medium">
          <span>Pick rotis, curries & dal</span>
          <span class="text-primary font-bold">Build →</span>
        </div>
      </a>

      <!-- Slide 3: Weekly Meal Plans -->
      <a href="#weekly-plans" class="w-[260px] sm:w-[280px] shrink-0 snap-start group relative rounded-2xl overflow-hidden shadow-sm hover:shadow-md border border-slate-200/80 bg-paper-card transition-all flex flex-col">
        <div class="relative h-40 overflow-hidden bg-slate-100">
          <img src="images/dalrice-tier.jpg" alt="Weekly Tiffin Subscription" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 pointer-events-none"/>
          <div class="absolute inset-0 bg-gradient-to-t from-black/75 via-black/25 to-transparent"></div>
          <span class="absolute top-2 left-2 bg-emerald-600 text-white text-[10px] font-bold px-2 py-0.5 rounded shadow-xs">Save 15%</span>
          <div class="absolute bottom-2.5 left-2.5 right-2.5 text-white">
            <h3 class="font-bold text-base leading-tight drop-shadow-xs">Weekly Meal Plan</h3>
            <p class="text-[11px] text-white/85 font-medium">5 or 7 Days Subscription</p>
          </div>
        </div>
        <div class="p-3 bg-white flex items-center justify-between text-xs text-slate-600 font-medium">
          <span>Free Daily Delivery</span>
          <span class="text-primary font-bold">Subscribe →</span>
        </div>
      </a>

      <!-- Slide 4: Shuddh Jain Food -->
      <a href="#signature-tiffins" class="w-[260px] sm:w-[280px] shrink-0 snap-start group relative rounded-2xl overflow-hidden shadow-sm hover:shadow-md border border-slate-200/80 bg-paper-card transition-all flex flex-col">
        <div class="relative h-40 overflow-hidden bg-slate-100">
          <img src="images/curry-tier.jpg" alt="100% Shuddh Jain Tiffin" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 pointer-events-none"/>
          <div class="absolute inset-0 bg-gradient-to-t from-black/75 via-black/25 to-transparent"></div>
          <span class="absolute top-2 left-2 bg-emerald-700 text-white text-[10px] font-bold px-2 py-0.5 rounded shadow-xs">100% Jain</span>
          <div class="absolute bottom-2.5 left-2.5 right-2.5 text-white">
            <h3 class="font-bold text-base leading-tight drop-shadow-xs">Shuddh Jain Food</h3>
            <p class="text-[11px] text-white/85 font-medium">No Onion • No Garlic</p>
          </div>
        </div>
        <div class="p-3 bg-white flex items-center justify-between text-xs text-slate-600 font-medium">
          <span>Pure Sattvic Ghee Meals</span>
          <span class="text-primary font-bold">View →</span>
        </div>
      </a>

      <!-- Slide 5: Essential 2-Tier Lunch -->
      <a href="#signature-tiffins" class="w-[260px] sm:w-[280px] shrink-0 snap-start group relative rounded-2xl overflow-hidden shadow-sm hover:shadow-md border border-slate-200/80 bg-paper-card transition-all flex flex-col">
        <div class="relative h-40 overflow-hidden bg-slate-100">
          <img src="images/dalrice-tier.jpg" alt="Essential 2-Tier Tiffin" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 pointer-events-none"/>
          <div class="absolute inset-0 bg-gradient-to-t from-black/75 via-black/25 to-transparent"></div>
          <span class="absolute top-2 left-2 bg-slate-800 text-white text-[10px] font-bold px-2 py-0.5 rounded shadow-xs">Everyday Saver</span>
          <div class="absolute bottom-2.5 left-2.5 right-2.5 text-white">
            <h3 class="font-bold text-base leading-tight drop-shadow-xs">Essential 2-Tier</h3>
            <p class="text-[11px] text-white/85 font-medium">From £6.99 • Light & Healthy</p>
          </div>
        </div>
        <div class="p-3 bg-white flex items-center justify-between text-xs text-slate-600 font-medium">
          <span>3x Phulkas + Sabzi + Dal</span>
          <span class="text-primary font-bold">Order →</span>
        </div>
      </a>

      <!-- Slide 6: Express Store Pickup -->
      <a href="#pickup-delivery" class="w-[260px] sm:w-[280px] shrink-0 snap-start group relative rounded-2xl overflow-hidden shadow-sm hover:shadow-md border border-slate-200/80 bg-paper-card transition-all flex flex-col">
        <div class="relative h-40 overflow-hidden bg-slate-100">
          <img src="images/phulkas-tier.jpg" alt="Express Store Pickup" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 pointer-events-none"/>
          <div class="absolute inset-0 bg-gradient-to-t from-black/75 via-black/25 to-transparent"></div>
          <span class="absolute top-2 left-2 bg-blue-600 text-white text-[10px] font-bold px-2 py-0.5 rounded shadow-xs">Park Central</span>
          <div class="absolute bottom-2.5 left-2.5 right-2.5 text-white">
            <h3 class="font-bold text-base leading-tight drop-shadow-xs">20m Store Pickup</h3>
            <p class="text-[11px] text-white/85 font-medium">48 Alfred Knight Way</p>
          </div>
        </div>
        <div class="p-3 bg-white flex items-center justify-between text-xs text-slate-600 font-medium">
          <span>Ready Hot in 20 Mins</span>
          <span class="text-primary font-bold">Map →</span>
        </div>
      </a>

    </div>

    <!-- Drag / Slide Hint for Mobile & Desktop -->
    <div class="flex items-center justify-between pt-2 text-[11px] text-slate-400">
      <span class="flex items-center gap-1">
        <span class="material-symbols-outlined text-[14px]">swipe</span>
        <span>Drag or swipe left/right to explore all categories</span>
      </span>
      <span class="font-semibold text-primary">6 Categories Available</span>
    </div>

  </div>
</section>

`;

html = html.substring(0, catStartIdx) + newCategoriesSlider + html.substring(catEndIdx);

// 4. Add the slider navigation and drag functions to JavaScript
const sliderJs = `
  // Categories Interactive Carousel Navigation & Drag-to-Scroll
  function slideCategories(dir) {
    const track = document.getElementById('categories-slider-track');
    if (!track) return;
    const scrollAmount = 296; // card width (280) + gap (16)
    track.scrollBy({ left: dir * scrollAmount, behavior: 'smooth' });
  }

  (function initCategoriesSliderDrag() {
    window.addEventListener('DOMContentLoaded', () => {
      const track = document.getElementById('categories-slider-track');
      if (!track) return;

      let isDown = false;
      let startX;
      let scrollLeft;

      track.addEventListener('mousedown', (e) => {
        isDown = true;
        track.style.cursor = 'grabbing';
        startX = e.pageX - track.offsetLeft;
        scrollLeft = track.scrollLeft;
      });

      track.addEventListener('mouseleave', () => {
        isDown = false;
        track.style.cursor = 'grab';
      });

      track.addEventListener('mouseup', () => {
        isDown = false;
        track.style.cursor = 'grab';
      });

      track.addEventListener('mousemove', (e) => {
        if (!isDown) return;
        e.preventDefault();
        const x = e.pageX - track.offsetLeft;
        const walk = (x - startX) * 1.5; // Drag sensitivity
        track.scrollLeft = scrollLeft - walk;
      });
    });
  })();
`;

if (html.includes('// BharatBN Quick-Order and Tag Handlers')) {
  html = html.replace('// BharatBN Quick-Order and Tag Handlers', sliderJs + '\n  // BharatBN Quick-Order and Tag Handlers');
} else {
  html = html.replace('</script>', sliderJs + '\n</script>');
}

fs.writeFileSync(indexPath, html, 'utf8');
console.log('Successfully updated badges and converted Categories to an interactive slider!');
