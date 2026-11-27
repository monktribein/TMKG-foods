const fs = require('fs');
const path = require('path');

const indexPath = path.join(__dirname, '..', 'index.html');
let html = fs.readFileSync(indexPath, 'utf8');

// 1. Add CSS to hide scrollbar on the slider track cleanly
if (!html.includes('#categories-slider-track::-webkit-scrollbar')) {
  const cssInjection = `
#categories-slider-track::-webkit-scrollbar {
  display: none !important;
}
#categories-slider-track {
  scrollbar-width: none !important;
  -ms-overflow-style: none !important;
}
`;
  html = html.replace('.hero-dish-card.active {', cssInjection + '\n.hero-dish-card.active {');
  console.log('Added CSS to hide scrollbar on categories track.');
}

// 2. Locate the Categories section track
const trackStartTag = '<div id="categories-slider-track"';
const trackEndTag = '<!-- Drag / Slide Hint for Mobile & Desktop -->';

const tStart = html.indexOf(trackStartTag);
const tEnd = html.indexOf(trackEndTag);

if (tStart === -1 || tEnd === -1) {
  console.error('Could not locate track markers!', { tStart, tEnd });
  process.exit(1);
}

// 6 Category cards template
const cardTemplates = `
      <!-- Slide 1: Daily 3-Tier Dabba -->
      <a href="#signature-tiffins" class="w-[260px] sm:w-[280px] shrink-0 group relative rounded-2xl overflow-hidden shadow-sm hover:shadow-md border border-slate-200/80 bg-paper-card transition-all flex flex-col hover:-translate-y-1 duration-300">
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
      <a href="#build-tiffin" class="w-[260px] sm:w-[280px] shrink-0 group relative rounded-2xl overflow-hidden shadow-sm hover:shadow-md border border-slate-200/80 bg-paper-card transition-all flex flex-col hover:-translate-y-1 duration-300">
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
      <a href="#weekly-plans" class="w-[260px] sm:w-[280px] shrink-0 group relative rounded-2xl overflow-hidden shadow-sm hover:shadow-md border border-slate-200/80 bg-paper-card transition-all flex flex-col hover:-translate-y-1 duration-300">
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
      <a href="#signature-tiffins" class="w-[260px] sm:w-[280px] shrink-0 group relative rounded-2xl overflow-hidden shadow-sm hover:shadow-md border border-slate-200/80 bg-paper-card transition-all flex flex-col hover:-translate-y-1 duration-300">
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
      <a href="#signature-tiffins" class="w-[260px] sm:w-[280px] shrink-0 group relative rounded-2xl overflow-hidden shadow-sm hover:shadow-md border border-slate-200/80 bg-paper-card transition-all flex flex-col hover:-translate-y-1 duration-300">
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
      <a href="#pickup-delivery" class="w-[260px] sm:w-[280px] shrink-0 group relative rounded-2xl overflow-hidden shadow-sm hover:shadow-md border border-slate-200/80 bg-paper-card transition-all flex flex-col hover:-translate-y-1 duration-300">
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
`;

// Create 2 identical sets for seamless continuous loop
const newTrackHtml = `<div id="categories-slider-track" class="flex gap-4 overflow-x-auto pb-4 pt-1 px-1 cursor-grab active:cursor-grabbing select-none" style="scrollbar-width: none; -ms-overflow-style: none; touch-action: pan-x pan-y;">
      ${cardTemplates}
      ${cardTemplates}
    </div>

    `;

html = html.substring(0, tStart) + newTrackHtml + html.substring(tEnd);

// 3. Update the bottom hint indicator
const oldHintRegex = /<!-- Drag \/ Slide Hint for Mobile & Desktop -->[\s\S]*?<\/div>/;
const newHint = `<!-- Continuous Auto-Slide Hint & Status Indicator -->
    <div class="flex items-center justify-between pt-2 text-[11px] text-slate-400">
      <span class="flex items-center gap-1.5 text-slate-500 font-medium">
        <span class="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
        <span>Continuous Auto-Slide • Hover or Drag to Pause</span>
      </span>
      <span class="font-semibold text-primary">6 Tiffin Categories</span>
    </div>`;

html = html.replace(oldHintRegex, newHint);

// 4. Update the slider JavaScript for continuous requestAnimationFrame auto-sliding
const oldJsRegex = /  \/\/ Categories Interactive Carousel Navigation & Drag-to-Scroll[\s\S]*?\/\/ BharatBN Quick-Order and Tag Handlers/;

const newContinuousJs = `  // Categories Continuous Auto-Slider & Interactive Controls
  let autoSlidePaused = false;
  let autoSlideResumeTimer = null;
  const autoSlideSpeed = 0.8; // Smooth cinematic velocity (px per frame)

  function slideCategories(dir) {
    const track = document.getElementById('categories-slider-track');
    if (!track) return;
    autoSlidePaused = true;
    clearTimeout(autoSlideResumeTimer);
    track.scrollBy({ left: dir * 296, behavior: 'smooth' });
    autoSlideResumeTimer = setTimeout(() => {
      autoSlidePaused = false;
    }, 3000);
  }

  (function initCategoriesContinuousAutoSlider() {
    window.addEventListener('DOMContentLoaded', () => {
      const track = document.getElementById('categories-slider-track');
      if (!track) return;

      // 1. Continuous smooth animation loop using requestAnimationFrame
      function continuousLoop() {
        if (!autoSlidePaused) {
          track.scrollLeft += autoSlideSpeed;
          // When half of the duplicated cards have passed, reset seamlessly to 0
          const halfWidth = track.scrollWidth / 2;
          if (track.scrollLeft >= halfWidth) {
            track.scrollLeft -= halfWidth;
          }
        }
        requestAnimationFrame(continuousLoop);
      }
      requestAnimationFrame(continuousLoop);

      // 2. Pause on hover so users can easily read, click, and interact
      track.addEventListener('mouseenter', () => {
        autoSlidePaused = true;
      });
      track.addEventListener('mouseleave', () => {
        if (!isDown) autoSlidePaused = false;
      });

      // 3. Touch support (mobile / tablets)
      track.addEventListener('touchstart', () => {
        autoSlidePaused = true;
        clearTimeout(autoSlideResumeTimer);
      }, { passive: true });
      track.addEventListener('touchend', () => {
        autoSlideResumeTimer = setTimeout(() => {
          autoSlidePaused = false;
        }, 2000);
      }, { passive: true });

      // 4. Mouse drag-to-scroll support
      let isDown = false;
      let startX = 0;
      let scrollLeft = 0;
      let hasDragged = false;

      track.addEventListener('mousedown', (e) => {
        isDown = true;
        hasDragged = false;
        autoSlidePaused = true;
        clearTimeout(autoSlideResumeTimer);
        startX = e.pageX - track.offsetLeft;
        scrollLeft = track.scrollLeft;
        track.style.cursor = 'grabbing';
      });

      window.addEventListener('mouseup', () => {
        if (isDown) {
          isDown = false;
          if (track) track.style.cursor = 'grab';
          autoSlideResumeTimer = setTimeout(() => {
            autoSlidePaused = false;
          }, 2000);
        }
      });

      track.addEventListener('mousemove', (e) => {
        if (!isDown) return;
        const x = e.pageX - track.offsetLeft;
        const walk = (x - startX) * 1.5;
        if (Math.abs(walk) > 4) {
          hasDragged = true;
          track.scrollLeft = scrollLeft - walk;
        }
      });

      track.addEventListener('click', (e) => {
        if (hasDragged) {
          e.preventDefault();
          e.stopPropagation();
        }
      }, true);
    });
  })();

  // BharatBN Quick-Order and Tag Handlers`;

html = html.replace(oldJsRegex, newContinuousJs);

fs.writeFileSync(indexPath, html, 'utf8');
console.log('Successfully applied continuous infinite auto-slide to Categories!');
