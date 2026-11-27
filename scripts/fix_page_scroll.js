const fs = require('fs');
const path = require('path');

const indexPath = path.join(__dirname, '..', 'index.html');
let html = fs.readFileSync(indexPath, 'utf8');

// 1. Fix CSS styles for smooth, reliable, visible page scrolling
const oldStyleRegex = /<style>@layer base\{[\s\S]*?<\/style>/;
const newStyle = `<style>
@layer base {
  html {
    scroll-behavior: smooth;
    scroll-padding-top: 76px;
    overflow-y: scroll !important;
  }
  body {
    margin: 0;
    padding: 0;
    overflow-x: hidden;
    width: 100%;
    min-height: 100vh;
  }
  main > :first-child { margin-top: 0 !important; }
  main > :last-child { margin-bottom: 0 !important; }
}

/* Beautiful, Visible, Slidable Scrollbar */
::-webkit-scrollbar {
  width: 10px;
  height: 8px;
}
::-webkit-scrollbar-track {
  background: #f7ece5;
}
::-webkit-scrollbar-thumb {
  background: #c5b8b1;
  border-radius: 6px;
  border: 2px solid #f7ece5;
}
::-webkit-scrollbar-thumb:hover {
  background: #790004;
}

.hero-dish-card.active {
  border-color: #790004 !important;
  box-shadow: 0 4px 14px rgba(121, 0, 4, 0.15) !important;
  background-color: #ffffff !important;
}
</style>`;

if (oldStyleRegex.test(html)) {
  html = html.replace(oldStyleRegex, newStyle);
  console.log('Replaced style tag with reliable scroll settings & visible scrollbar.');
}

// 2. Clean body tag
html = html.replace(
  'class="bg-paper-base font-body-md text-body-md text-on-surface antialiased overflow-x-hidden w-full max-w-full"',
  'class="bg-paper-base font-body-md text-body-md text-on-surface antialiased"'
);

// 3. Fix Categories Slider Track attributes to ensure non-blocking touch/pan and clear scrollability
html = html.replace(
  'class="flex gap-4 overflow-x-auto scroll-smooth snap-x snap-mandatory pb-4 pt-1 px-1 cursor-grab active:cursor-grabbing select-none" style="scrollbar-width: thin; scrollbar-color: #cbd5e1 transparent;"',
  'class="flex gap-4 overflow-x-auto scroll-smooth snap-x snap-mandatory pb-4 pt-1 px-1 cursor-grab active:cursor-grabbing" style="scrollbar-width: thin; scrollbar-color: #790004 #f7ece5; touch-action: pan-x pan-y;"'
);

// 4. Update the mouse drag JS to never lock or block window scrolling
const oldSliderJs = /  \/\/ Categories Interactive Carousel Navigation & Drag-to-Scroll[\s\S]*?\/\/ BharatBN Quick-Order and Tag Handlers/;
const newSliderJs = `  // Categories Interactive Carousel Navigation & Drag-to-Scroll
  function slideCategories(dir) {
    const track = document.getElementById('categories-slider-track');
    if (!track) return;
    const scrollAmount = 296; // card width + gap
    track.scrollBy({ left: dir * scrollAmount, behavior: 'smooth' });
  }

  (function initCategoriesSliderDrag() {
    window.addEventListener('DOMContentLoaded', () => {
      const track = document.getElementById('categories-slider-track');
      if (!track) return;

      let isDown = false;
      let startX = 0;
      let scrollLeft = 0;
      let hasDragged = false;

      track.addEventListener('mousedown', (e) => {
        isDown = true;
        hasDragged = false;
        startX = e.pageX - track.offsetLeft;
        scrollLeft = track.scrollLeft;
      });

      window.addEventListener('mouseup', () => {
        isDown = false;
        if (track) track.style.cursor = 'grab';
      });

      track.addEventListener('mousemove', (e) => {
        if (!isDown) return;
        const x = e.pageX - track.offsetLeft;
        const walk = (x - startX) * 1.5;
        if (Math.abs(walk) > 4) {
          hasDragged = true;
          track.style.cursor = 'grabbing';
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

if (oldSliderJs.test(html)) {
  html = html.replace(oldSliderJs, newSliderJs);
  console.log('Updated slider JS to non-blocking window listeners.');
}

fs.writeFileSync(indexPath, html, 'utf8');
console.log('Successfully fixed page scrolling!');
