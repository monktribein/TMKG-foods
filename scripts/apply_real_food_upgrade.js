const fs = require('fs');

let html = fs.readFileSync('index.html', 'utf8');

// 1. Remove 'active' from closed button (line 104)
html = html.replace(
  '<button class="px-3 py-1.5 rounded-lg text-label-md font-label-md bg-paper-subtle text-on-surface hover:bg-surface-container-high transition-colors flex items-center gap-1 active" onclick="setTiffinViewState(\'closed\', this)" type="button">',
  '<button class="px-3 py-1.5 rounded-lg text-label-md font-label-md bg-paper-subtle text-on-surface hover:bg-surface-container-high transition-colors flex items-center gap-1" onclick="setTiffinViewState(\'closed\', this)" type="button">'
);

// 2. Add the Toggle Header and the Real Food Gallery alongside 3D container
const oldHeader = `<div class="flex items-center justify-between px-space-sm py-space-xs bg-paper-base/90 rounded-xl mb-2">
<div class="flex items-center gap-2">
<span class="w-2.5 h-2.5 rounded-full bg-hygiene-gold"></span>
<span class="text-label-md font-label-md text-on-surface">3D Real-Time Tiffin View</span>
<span class="text-body-sm text-ink-muted hidden sm:inline">• Drag to orbit</span>
</div>
<span class="text-[11px] font-mono uppercase tracking-wider text-ink-muted bg-paper-card px-2 py-0.5 rounded shadow-xs">v4.2 Realistic Shader</span>
</div>`;

const newHeader = `<div class="flex items-center justify-between px-space-sm py-space-xs bg-paper-base/90 rounded-xl mb-2 flex-wrap gap-2">
<div class="flex items-center gap-2">
<span class="w-2.5 h-2.5 rounded-full bg-hygiene-gold animate-pulse"></span>
<span class="text-label-md font-label-md text-on-surface font-semibold">Live 3D Tiffin Experience</span>
<span class="text-body-sm text-ink-muted hidden sm:inline">• 360° Drag &amp; Explore</span>
</div>
<div class="flex items-center gap-1 bg-paper-card p-1 rounded-lg border border-outline-variant/30 text-body-sm">
<button id="btn-show-3d" type="button" onclick="switchHeroDisplay('3d')" class="px-2.5 py-1 rounded-md text-label-sm font-label-sm bg-primary text-on-primary shadow-xs font-semibold flex items-center gap-1 transition-all">
<span class="material-symbols-outlined text-[15px]">view_in_ar</span>
<span>3D Interactive</span>
</button>
<button id="btn-show-photos" type="button" onclick="switchHeroDisplay('photos')" class="px-2.5 py-1 rounded-md text-label-sm font-label-sm bg-paper-subtle text-ink-muted hover:text-on-surface flex items-center gap-1 transition-all">
<span class="material-symbols-outlined text-[15px]">photo_library</span>
<span>Real Food HD</span>
</button>
</div>
</div>`;

html = html.replace(oldHeader, newHeader);

// 3. Add the Photo Gallery container right after 3D container
const old3DWrapper = `<div class="relative w-full h-[460px] md:h-[540px] rounded-xl overflow-hidden bg-surface-container-lowest shadow-inner flex items-center justify-center">
<!-- STITCH_THREEJS_START:ANIMATION_8 class="w-full h-full min-h-[460px] md:min-h-[540px] bg-transparent block" -->
<div class="w-full h-full min-h-[460px] md:min-h-[540px] bg-transparent block" style="display:block;">
<script src="https://ajax.googleapis.com/ajax/libs/threejs/r125/three.min.js"></script>
<div id="threejs-container-ANIMATION_8" style="width:100%;height:100%"></div>
<script src="js/hero-3d.js"></script>
</div>
<!-- STITCH_THREEJS_END:ANIMATION_8 -->
<!-- Floating Live Hint Overlay -->
<div class="absolute bottom-4 left-4 pointer-events-none bg-paper-card/90 backdrop-blur-md px-3 py-1.5 rounded-md shadow-sm flex items-center gap-2 text-ink-muted text-body-sm font-body-sm">
<span class="material-symbols-outlined text-secondary text-[18px]">touch_app</span>
<span>Click &amp; rotate container in 360°</span>
</div>
</div>`;

const new3DWrapper = `<div id="hero-3d-view-wrapper" class="relative w-full h-[460px] md:h-[540px] rounded-xl overflow-hidden bg-surface-container-lowest shadow-inner flex items-center justify-center transition-all duration-300">
<!-- STITCH_THREEJS_START:ANIMATION_8 class="w-full h-full min-h-[460px] md:min-h-[540px] bg-transparent block" -->
<div class="w-full h-full min-h-[460px] md:min-h-[540px] bg-transparent block" style="display:block;">
<script src="https://ajax.googleapis.com/ajax/libs/threejs/r125/three.min.js"></script>
<div id="threejs-container-ANIMATION_8" style="width:100%;height:100%"></div>
<script src="js/hero-3d.js"></script>
</div>
<!-- STITCH_THREEJS_END:ANIMATION_8 -->
<!-- Floating Live Hint Overlay -->
<div class="absolute bottom-4 left-4 pointer-events-none bg-paper-card/90 backdrop-blur-md px-3 py-1.5 rounded-md shadow-sm flex items-center gap-2 text-ink-muted text-body-sm font-body-sm">
<span class="material-symbols-outlined text-secondary text-[18px]">touch_app</span>
<span>Click &amp; rotate container in 360°</span>
</div>
</div>

<!-- REAL FOOD HD PHOTO SHOWCASE (Toggleable) -->
<div id="hero-photo-gallery-wrapper" class="hidden relative w-full min-h-[460px] md:min-h-[540px] rounded-xl overflow-hidden bg-paper-subtle p-3 transition-all duration-300 flex-col justify-between">
  <div class="text-center py-2">
    <span class="text-label-sm font-label-sm text-primary uppercase tracking-widest font-bold">100% Authentic Birmingham Kitchen Prep</span>
    <h3 class="font-headline-sm text-headline-sm text-on-surface">Fresh Homemade Vegetarian Tiffin Dishes</h3>
  </div>
  
  <div class="grid grid-cols-1 md:grid-cols-3 gap-3 my-auto">
    <!-- Tier 3: Phulkas & Salad -->
    <div class="bg-paper-card rounded-xl overflow-hidden shadow-md border border-outline-variant/30 flex flex-col group hover:shadow-xl transition-shadow">
      <div class="relative h-44 overflow-hidden bg-surface-container-low">
        <img src="images/phulkas-tier.jpg" alt="Tier 3: Hand-rolled Ghee Phulkas with Fresh Kachumber Salad & Pickle" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"/>
        <span class="absolute top-2 left-2 bg-primary text-on-primary text-[11px] font-bold px-2 py-0.5 rounded shadow-xs">TIER 3 (TOP)</span>
      </div>
      <div class="p-3">
        <h4 class="font-bold text-body-md text-on-surface">Ghee Phulkas &amp; Salad</h4>
        <p class="text-body-sm text-ink-muted text-[13px] mt-0.5">3x soft wholewheat rotis brushed with desi ghee, crisp cucumber, tomato, green chili &amp; mango achar.</p>
      </div>
    </div>

    <!-- Tier 2: Shahi Paneer & Bhindi -->
    <div class="bg-paper-card rounded-xl overflow-hidden shadow-md border border-outline-variant/30 flex flex-col group hover:shadow-xl transition-shadow">
      <div class="relative h-44 overflow-hidden bg-surface-container-low">
        <img src="images/curry-tier.jpg" alt="Tier 2: Shahi Paneer Butter Masala and Crispy Spiced Aloo Bhindi" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"/>
        <span class="absolute top-2 left-2 bg-primary text-on-primary text-[11px] font-bold px-2 py-0.5 rounded shadow-xs">TIER 2 (MIDDLE)</span>
      </div>
      <div class="p-3">
        <h4 class="font-bold text-body-md text-on-surface">Shahi Paneer &amp; Bhindi</h4>
        <p class="text-body-sm text-ink-muted text-[13px] mt-0.5">Mouth-watering creamy cottage cheese curry with seared paneer cubes &amp; pan-fried spiced okra masala.</p>
      </div>
    </div>

    <!-- Tier 1: Dal Tadka & Jeera Rice -->
    <div class="bg-paper-card rounded-xl overflow-hidden shadow-md border border-outline-variant/30 flex flex-col group hover:shadow-xl transition-shadow">
      <div class="relative h-44 overflow-hidden bg-surface-container-low">
        <img src="images/dalrice-tier.jpg" alt="Tier 1: Golden Dal Tadka and Aromatic Aged Basmati Jeera Rice" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"/>
        <span class="absolute top-2 left-2 bg-primary text-on-primary text-[11px] font-bold px-2 py-0.5 rounded shadow-xs">TIER 1 (BOTTOM)</span>
      </div>
      <div class="p-3">
        <h4 class="font-bold text-body-md text-on-surface">Dal Tadka &amp; Jeera Rice</h4>
        <p class="text-body-sm text-ink-muted text-[13px] mt-0.5">Slow-simmered yellow lentils tempered with cumin, chili &amp; garlic, paired with fluffy fragrant Basmati rice.</p>
      </div>
    </div>
  </div>

  <div class="flex items-center justify-between pt-2 px-1 text-ink-muted text-[12px]">
    <span class="flex items-center gap-1"><span class="material-symbols-outlined text-pure-veg-green text-[16px]">verified</span> 100% Shuddh Vegetarian &amp; Jain Friendly</span>
    <button onclick="switchHeroDisplay('3d')" class="text-primary hover:underline font-semibold flex items-center gap-1">
      <span>Back to 3D View</span>
      <span class="material-symbols-outlined text-[14px]">arrow_forward</span>
    </button>
  </div>
</div>`;

html = html.replace(old3DWrapper, new3DWrapper);

// 4. Add switchHeroDisplay javascript handler right before </script> in bottom script tag
const oldScriptEnd = 'function setTiffinViewState(state, buttonEl) {';
const newScriptPart = `// Switch between 3D Interactive Model and Real Food Photo Gallery
  function switchHeroDisplay(mode) {
    const view3D = document.getElementById('hero-3d-view-wrapper');
    const viewPhotos = document.getElementById('hero-photo-gallery-wrapper');
    const btn3D = document.getElementById('btn-show-3d');
    const btnPhotos = document.getElementById('btn-show-photos');
    const stateGroup = document.getElementById('tiffin-state-group');
    
    if (mode === 'photos') {
      if (view3D) view3D.classList.add('hidden');
      if (viewPhotos) viewPhotos.classList.remove('hidden');
      if (btn3D) {
        btn3D.classList.remove('bg-primary', 'text-on-primary', 'shadow-xs');
        btn3D.classList.add('bg-paper-subtle', 'text-ink-muted');
      }
      if (btnPhotos) {
        btnPhotos.classList.remove('bg-paper-subtle', 'text-ink-muted');
        btnPhotos.classList.add('bg-primary', 'text-on-primary', 'shadow-xs');
      }
      if (stateGroup) stateGroup.parentElement.classList.add('opacity-40', 'pointer-events-none');
    } else {
      if (viewPhotos) viewPhotos.classList.add('hidden');
      if (view3D) view3D.classList.remove('hidden');
      if (btnPhotos) {
        btnPhotos.classList.remove('bg-primary', 'text-on-primary', 'shadow-xs');
        btnPhotos.classList.add('bg-paper-subtle', 'text-ink-muted');
      }
      if (btn3D) {
        btn3D.classList.remove('bg-paper-subtle', 'text-ink-muted');
        btn3D.classList.add('bg-primary', 'text-on-primary', 'shadow-xs');
      }
      if (stateGroup) stateGroup.parentElement.classList.remove('opacity-40', 'pointer-events-none');
    }
  }

  function setTiffinViewState(state, buttonEl) {`;

html = html.replace(oldScriptEnd, newScriptPart);

fs.writeFileSync('index.html', html, 'utf8');
console.log('Successfully upgraded index.html with Real Food Photography and 3D View switcher!');
