const fs = require('fs');

let html = fs.readFileSync('index.html', 'utf8');

// 1. Add Ticker CSS to head styles
const styleNeedle = '::-webkit-scrollbar{display:none;}';
const tickerStyle = `::-webkit-scrollbar{display:none;}
@keyframes topTicker {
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
.hero-dish-card.active {
  border-color: #790004 !important;
  box-shadow: 0 4px 14px rgba(121, 0, 4, 0.15) !important;
  background-color: #ffffff !important;
}`;

html = html.replace(styleNeedle, tickerStyle);

// 2. Replace the entire old <header> and secondary notification banner
const headerStart = '<header class="fixed top-0 left-0 right-0 z-50 bg-paper-card/95 backdrop-blur-md shadow-[0_2px_8px_rgba(33,28,24,0.06)]">';
const heroSectionStart = '<!-- Section 1: Cinematic 3D Hero -->';

const headerIdx = html.indexOf(headerStart);
const heroIdx = html.indexOf(heroSectionStart);

if (headerIdx === -1 || heroIdx === -1) {
  console.error('Could not find header or hero start markers');
  process.exit(1);
}

const newHeaderAndSlider = `<header class="fixed top-0 left-0 right-0 z-50 shadow-sm">
  <!-- TOP RUNNING ANNOUNCEMENT SLIDER (Ticker above Navbar) -->
  <div class="w-full bg-[#790004] text-[#FAF7F2] py-2 overflow-hidden border-b border-[#5a0003] select-none text-xs font-medium">
    <div class="animate-ticker flex items-center gap-8 whitespace-nowrap">
      <div class="flex items-center gap-2">
        <span class="bg-white/20 px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider">🚚 Free Delivery</span>
        <span>Park Central &amp; Birmingham City Centre on Weekly Subscriptions</span>
      </div>
      <span class="text-white/40 font-bold">•</span>
      <div class="flex items-center gap-2">
        <span class="bg-emerald-600 px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider">🌿 100% Shuddh</span>
        <span>Pure Vegetarian Homestyle Kitchen • Jain Friendly Options</span>
      </div>
      <span class="text-white/40 font-bold">•</span>
      <div class="flex items-center gap-2">
        <span class="bg-amber-500 text-black px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider">⏰ Daily Cutoff</span>
        <span>Lunch by 10:30 AM • Dinner by 4:30 PM (Mon - Sun)</span>
      </div>
      <span class="text-white/40 font-bold">•</span>
      <div class="flex items-center gap-2">
        <span class="bg-white/20 px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider">📍 Pickup in 20m</span>
        <span>48 Alfred Knight Way, Park Central, Birmingham, B15 2BH</span>
      </div>
      <span class="text-white/40 font-bold">•</span>
      <div class="flex items-center gap-2">
        <span class="bg-emerald-500 text-black px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider">💬 WhatsApp</span>
        <span>Fast Direct Ordering &amp; Menu Updates: 07557 657304</span>
      </div>
      <span class="text-white/40 font-bold">•</span>
      <div class="flex items-center gap-2">
        <span class="bg-yellow-400 text-black px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider">★ 4.9/5 Rating</span>
        <span>Trusted by 350+ Birmingham Students &amp; Working Professionals</span>
      </div>
      <span class="text-white/40 font-bold">•</span>

      <!-- Duplicate for seamless infinite loop -->
      <div class="flex items-center gap-2">
        <span class="bg-white/20 px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider">🚚 Free Delivery</span>
        <span>Park Central &amp; Birmingham City Centre on Weekly Subscriptions</span>
      </div>
      <span class="text-white/40 font-bold">•</span>
      <div class="flex items-center gap-2">
        <span class="bg-emerald-600 px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider">🌿 100% Shuddh</span>
        <span>Pure Vegetarian Homestyle Kitchen • Jain Friendly Options</span>
      </div>
      <span class="text-white/40 font-bold">•</span>
      <div class="flex items-center gap-2">
        <span class="bg-amber-500 text-black px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider">⏰ Daily Cutoff</span>
        <span>Lunch by 10:30 AM • Dinner by 4:30 PM (Mon - Sun)</span>
      </div>
      <span class="text-white/40 font-bold">•</span>
      <div class="flex items-center gap-2">
        <span class="bg-white/20 px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider">📍 Pickup in 20m</span>
        <span>48 Alfred Knight Way, Park Central, Birmingham, B15 2BH</span>
      </div>
      <span class="text-white/40 font-bold">•</span>
      <div class="flex items-center gap-2">
        <span class="bg-emerald-500 text-black px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider">💬 WhatsApp</span>
        <span>Fast Direct Ordering &amp; Menu Updates: 07557 657304</span>
      </div>
      <span class="text-white/40 font-bold">•</span>
      <div class="flex items-center gap-2">
        <span class="bg-yellow-400 text-black px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider">★ 4.9/5 Rating</span>
        <span>Trusted by 350+ Birmingham Students &amp; Working Professionals</span>
      </div>
      <span class="text-white/40 font-bold">•</span>
    </div>
  </div>

  <!-- SHORT & CLEAR MAIN NAVBAR -->
  <nav class="w-full bg-[#FAF7F2]/95 backdrop-blur-md border-b border-[#E5DDD0]">
    <div class="max-w-7xl mx-auto px-4 md:px-6 h-16 flex items-center justify-between gap-4">
      
      <!-- Brand Logo & Name -->
      <a href="#" class="flex items-center gap-2.5 shrink-0 group">
        <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuAEPXbZDjNgAJJFehZFZBc6Y0TrN2MG-JQ26Tw2EdhxhhSVP97Q2eiVJj37tYGEhgwlV2y8s8TmVK0V7aBxDFAYFkyKzY-i4J9KIJk8pFqm65xy669fYvWaCM0m4mTI3Q4Ob49nihg0m3ola40Wq9XONB0W53U-3z8fDhZkoO3XNj7x0ntqbhuuyv7fYeT60zpphdMqhP8or7b6uJ_h64UJJ8bCdwlLELw3SGhvGLQG" alt="TMKG Tiffin Express" class="h-9 w-auto object-contain group-hover:scale-105 transition-transform"/>
        <div class="flex flex-col">
          <div class="flex items-center gap-2">
            <span class="font-serif font-bold text-base md:text-lg text-primary tracking-tight leading-none">TMKG Tiffin Express</span>
            <span class="inline-flex items-center gap-1 text-[10px] font-bold text-pure-veg-green bg-green-50 px-2 py-0.5 rounded-full border border-green-200">
              <span class="w-1.5 h-1.5 rounded-full bg-pure-veg-green"></span> Pure Veg
            </span>
          </div>
          <span class="text-[11px] text-ink-muted">Park Central, Birmingham B15 • Homestyle Food</span>
        </div>
      </a>

      <!-- Clear, Concise Nav Links -->
      <div class="hidden lg:flex items-center gap-6 text-sm font-semibold text-on-surface">
        <a href="#signature-tiffins" class="hover:text-primary transition-colors">Our Tiffins</a>
        <a href="#build-tiffin" class="hover:text-primary transition-colors flex items-center gap-1.5">
          <span>Build Your Own</span>
          <span class="text-[10px] bg-hygiene-gold text-white font-bold px-1.5 py-0.5 rounded">Custom</span>
        </a>
        <a href="#weekly-tiffin" class="hover:text-primary transition-colors">Weekly Plan</a>
        <a href="#contact-and-pickup" class="hover:text-primary transition-colors">Pickup &amp; Delivery</a>
      </div>

      <!-- Quick Actions -->
      <div class="flex items-center gap-2.5 shrink-0">
        <a href="https://wa.me/447557657304" target="_blank" rel="noopener noreferrer" class="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-pure-veg-green text-white text-xs font-bold shadow-xs hover:bg-emerald-700 transition-colors">
          <span class="material-symbols-outlined text-[16px]">chat</span>
          <span>WhatsApp</span>
        </a>
        
        <button onclick="openCartDrawer()" class="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-primary text-white text-xs font-bold shadow-xs hover:bg-primary-container transition-all">
          <span class="material-symbols-outlined text-[16px]">shopping_bag</span>
          <span id="nav-cart-btn-label">Basket (£0.00)</span>
        </button>

        <!-- Mobile Menu Toggle Button -->
        <button onclick="toggleMobileNav()" class="lg:hidden p-2 rounded-lg text-on-surface hover:bg-paper-subtle transition-colors" type="button" aria-label="Toggle Menu">
          <span class="material-symbols-outlined text-[24px]">menu</span>
        </button>
      </div>

    </div>

    <!-- Mobile Dropdown Menu -->
    <div id="mobile-nav-menu" class="hidden lg:hidden bg-paper-card border-t border-border-warm px-4 py-3 space-y-2">
      <a href="#signature-tiffins" onclick="toggleMobileNav()" class="block py-2 text-sm font-semibold text-on-surface hover:text-primary">Our Tiffins</a>
      <a href="#build-tiffin" onclick="toggleMobileNav()" class="block py-2 text-sm font-semibold text-on-surface hover:text-primary flex items-center justify-between">
        <span>Build Your Own Tiffin</span>
        <span class="text-[10px] bg-hygiene-gold text-white font-bold px-1.5 py-0.5 rounded">Custom</span>
      </a>
      <a href="#weekly-tiffin" onclick="toggleMobileNav()" class="block py-2 text-sm font-semibold text-on-surface hover:text-primary">Weekly Subscription (Save 15%)</a>
      <a href="#contact-and-pickup" onclick="toggleMobileNav()" class="block py-2 text-sm font-semibold text-on-surface hover:text-primary">Pickup &amp; Delivery Location</a>
      <div class="pt-2 border-t border-border-warm flex items-center justify-between text-xs text-ink-muted">
        <span>📍 48 Alfred Knight Way, B15 2BH</span>
        <span>📞 07557 657304</span>
      </div>
    </div>
  </nav>
</header>

<main class="w-full pt-[104px] bg-paper-base min-h-screen"><div class="flex flex-col w-full">
`;

html = html.substring(0, headerIdx) + newHeaderAndSlider + html.substring(heroIdx);
console.log('Successfully replaced Header and Navbar with Running Slider + Clean Navbar!');

// 3. Remove 3D Showcase and Replace with Real Food Tiffin Showcase in Section 1
const rightHeroNeedle = '<!-- Right 3D Interactive Showcase (7 Cols) -->';
const signatureSectionNeedle = '<!-- Section 2: Three Distinct Signature Tiffins (Non-identical Physical Presentations) -->';

const rightHeroIdx = html.indexOf(rightHeroNeedle);
const signatureIdx = html.indexOf(signatureSectionNeedle);

if (rightHeroIdx === -1 || signatureIdx === -1) {
  console.error('Could not find right hero or signature section markers');
  process.exit(1);
}

const newRealFoodShowcase = `<!-- Right Authentic Real Food Tiffin Showcase (7 Cols) - 100% Real Food, Zero 3D -->
<div class="lg:col-span-7 flex flex-col items-center relative">
  <div class="w-full relative rounded-2xl bg-gradient-to-b from-paper-card via-surface-container-low to-paper-subtle p-4 md:p-6 shadow-xl border border-border-warm/70">
    
    <!-- Header Showcase Badge Bar -->
    <div class="flex items-center justify-between mb-4 flex-wrap gap-2">
      <div class="flex items-center gap-2">
        <span class="w-2.5 h-2.5 rounded-full bg-pure-veg-green animate-pulse"></span>
        <span class="text-xs font-bold uppercase tracking-wider text-primary">Authentic 3-Tier Meal Presentation</span>
      </div>
      <div class="flex items-center gap-1.5 text-xs font-semibold text-hygiene-gold bg-amber-50 px-2.5 py-1 rounded-full border border-amber-200">
        <span>★★★★★</span>
        <span class="text-ink-muted">4.9/5 Rating (Birmingham)</span>
      </div>
    </div>

    <!-- 3-Tier Real Food Dish Cards Grid -->
    <div class="grid grid-cols-1 md:grid-cols-3 gap-3 mb-4">
      
      <!-- Tier 3: Phulkas & Salad (Top) -->
      <div onclick="selectHeroDish(0)" id="hero-dish-card-0" class="hero-dish-card active cursor-pointer bg-paper-card rounded-xl overflow-hidden shadow-sm border-2 border-primary transition-all p-2.5 flex flex-col group">
        <div class="relative h-44 rounded-lg overflow-hidden bg-surface-container-low mb-2">
          <img src="images/phulkas-tier.jpg" alt="Tier 3: Hand-rolled Ghee Phulkas & Fresh Salad" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"/>
          <span class="absolute top-2 left-2 bg-primary text-white text-[10px] font-bold px-2 py-0.5 rounded shadow-xs uppercase">Tier 3 (Top)</span>
          <span class="absolute bottom-2 right-2 bg-black/60 backdrop-blur-xs text-white text-[10px] font-semibold px-2 py-0.5 rounded">3x Ghee Phulkas</span>
        </div>
        <h4 class="font-bold text-sm text-on-surface group-hover:text-primary transition-colors">Phulkas &amp; Salad</h4>
        <p class="text-[12px] text-ink-muted leading-snug mt-1">Soft wholewheat rotis brushed with ghee, cucumber, tomato, green chili &amp; mango pickle.</p>
      </div>

      <!-- Tier 2: Shahi Paneer & Bhindi (Middle) -->
      <div onclick="selectHeroDish(1)" id="hero-dish-card-1" class="hero-dish-card cursor-pointer bg-paper-card rounded-xl overflow-hidden shadow-sm border border-border-warm/60 hover:border-primary/60 transition-all p-2.5 flex flex-col group">
        <div class="relative h-44 rounded-lg overflow-hidden bg-surface-container-low mb-2">
          <img src="images/curry-tier.jpg" alt="Tier 2: Shahi Paneer Butter Masala & Bhindi" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"/>
          <span class="absolute top-2 left-2 bg-primary text-white text-[10px] font-bold px-2 py-0.5 rounded shadow-xs uppercase">Tier 2 (Middle)</span>
          <span class="absolute bottom-2 right-2 bg-black/60 backdrop-blur-xs text-white text-[10px] font-semibold px-2 py-0.5 rounded">Curry &amp; Sabzi</span>
        </div>
        <h4 class="font-bold text-sm text-on-surface group-hover:text-primary transition-colors">Shahi Paneer &amp; Bhindi</h4>
        <p class="text-[12px] text-ink-muted leading-snug mt-1">Rich cottage cheese in creamy makhani gravy paired with spiced crispy aloo bhindi masala.</p>
      </div>

      <!-- Dish 3: Dal Tadka & Jeera Rice (Bottom) -->
      <div onclick="selectHeroDish(2)" id="hero-dish-card-2" class="hero-dish-card cursor-pointer bg-paper-card rounded-xl overflow-hidden shadow-sm border border-border-warm/60 hover:border-primary/60 transition-all p-2.5 flex flex-col group">
        <div class="relative h-44 rounded-lg overflow-hidden bg-surface-container-low mb-2">
          <img src="images/dalrice-tier.jpg" alt="Tier 1: Golden Dal Tadka & Aged Basmati Rice" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"/>
          <span class="absolute top-2 left-2 bg-primary text-white text-[10px] font-bold px-2 py-0.5 rounded shadow-xs uppercase">Tier 1 (Base)</span>
          <span class="absolute bottom-2 right-2 bg-black/60 backdrop-blur-xs text-white text-[10px] font-semibold px-2 py-0.5 rounded">Dal &amp; Rice</span>
        </div>
        <h4 class="font-bold text-sm text-on-surface group-hover:text-primary transition-colors">Dal Tadka &amp; Rice</h4>
        <p class="text-[12px] text-ink-muted leading-snug mt-1">Slow-simmered yellow lentils tempered with cumin &amp; chili, paired with fragrant Basmati rice.</p>
      </div>

    </div>

    <!-- Active Dish Spotlight Detail Box -->
    <div id="hero-spotlight-desc" class="p-3 bg-paper-card rounded-xl border border-border-warm/60 mb-4 flex items-center justify-between gap-4 shadow-xs">
      <div class="flex items-center gap-3">
        <span class="text-2xl">🫓</span>
        <div>
          <span class="font-bold text-xs text-primary uppercase tracking-wide">Featured In Every Tiffin</span>
          <p class="text-xs text-on-surface font-medium mt-0.5">Hand-rolled every morning on tawa with desi ghee — zero frozen dough or chemicals.</p>
        </div>
      </div>
      <span class="text-[11px] font-bold text-pure-veg-green bg-green-50 px-2.5 py-1 rounded-full border border-green-200 shrink-0">100% Shuddh Veg</span>
    </div>

    <!-- Order Bar / Pricing Action -->
    <div class="bg-paper-card rounded-xl p-3 border border-border-warm/60 flex flex-col sm:flex-row items-center justify-between gap-3 shadow-xs">
      <div class="flex items-center gap-3">
        <div class="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold text-lg shrink-0">
          🍱
        </div>
        <div>
          <div class="flex items-center gap-2">
            <span class="font-bold text-sm text-on-surface">Complete 3-Tier Homestyle Tiffin</span>
            <span class="text-xs font-bold text-primary bg-primary/10 px-2 py-0.5 rounded">£8.99</span>
          </div>
          <span class="text-xs text-ink-muted">Delivered warm in stainless steel insulated container</span>
        </div>
      </div>
      
      <div class="flex items-center gap-2 w-full sm:w-auto">
        <button onclick="addQuickTiffinToCart()" class="flex-1 sm:flex-none px-4 py-2 rounded-lg bg-primary text-white text-xs font-bold hover:bg-primary-container shadow-sm flex items-center justify-center gap-1.5 transition-colors">
          <span class="material-symbols-outlined text-[16px]">add_shopping_cart</span>
          <span>Add to Basket (£8.99)</span>
        </button>
        <a href="https://wa.me/447557657304?text=Hi%20TMKG%20Foods%2C%20I%20would%20like%20to%20order%20the%20Classic%20Tiffin%20(£8.99)" target="_blank" rel="noopener noreferrer" class="flex-1 sm:flex-none px-3.5 py-2 rounded-lg bg-pure-veg-green text-white text-xs font-bold hover:bg-emerald-700 shadow-sm flex items-center justify-center gap-1.5 transition-colors">
          <span class="material-symbols-outlined text-[16px]">chat</span>
          <span>WhatsApp</span>
        </a>
      </div>
    </div>

  </div>
</div>
</div>
</div>
</section>
`;

html = html.substring(0, rightHeroIdx) + newRealFoodShowcase + html.substring(signatureIdx);
console.log('Successfully replaced 3D showcase with Real Food Tiffin Showcase!');

// 4. Remove 'View in 3D' buttons in Signature Tiffins (and make the order button full width)
html = html.replace(
  `<button class="flex-1 py-2.5 rounded-lg bg-primary text-on-primary font-label-md text-label-md shadow-sm hover:bg-primary-container transition-colors" onclick="selectTiffinForBuilder('Essential', '6.99')" type="button">
              Customize (£6.99)
            </button>
<button class="px-3 py-2.5 rounded-lg bg-paper-subtle text-on-surface hover:bg-surface-container-high transition-colors" onclick="window.setTiffinState &amp;&amp; window.setTiffinState('exploded')" title="View in 3D" type="button">
<span class="material-symbols-outlined text-[18px]">view_in_ar</span>
</button>`,
  `<button class="w-full py-2.5 rounded-lg bg-primary text-on-primary font-label-md text-label-md shadow-sm hover:bg-primary-container transition-colors flex items-center justify-center gap-2" onclick="selectTiffinForBuilder('Essential', '6.99')" type="button">
              <span>Customize Essential Tiffin (£6.99)</span>
              <span class="material-symbols-outlined text-[18px]">arrow_forward</span>
            </button>`
);

html = html.replace(
  `<button class="flex-1 py-3 rounded-lg bg-primary text-on-primary font-label-lg text-label-lg shadow-md hover:bg-primary-container transition-all" onclick="selectTiffinForBuilder('Classic', '8.99')" type="button">
              Order Classic (£8.99)
            </button>
<button class="px-3.5 py-3 rounded-lg bg-paper-subtle text-on-surface hover:bg-surface-container-high transition-colors" onclick="window.setTiffinState &amp;&amp; window.setTiffinState('open_lid')" title="Preview Open View" type="button">
<span class="material-symbols-outlined text-[20px]">view_in_ar</span>
</button>`,
  `<button class="w-full py-3 rounded-lg bg-primary text-on-primary font-label-lg text-label-lg shadow-md hover:bg-primary-container transition-all flex items-center justify-center gap-2" onclick="selectTiffinForBuilder('Classic', '8.99')" type="button">
              <span>Order Classic Tiffin Feast (£8.99)</span>
              <span class="material-symbols-outlined text-[20px]">arrow_forward</span>
            </button>`
);

html = html.replace(
  `<button class="flex-1 py-2.5 rounded-lg bg-primary text-on-primary font-label-md text-label-md shadow-sm hover:bg-primary-container transition-colors" onclick="selectTiffinForBuilder('Royal', '11.99')" type="button">
              Customize (£11.99)
            </button>
<button class="px-3 py-2.5 rounded-lg bg-paper-subtle text-on-surface hover:bg-surface-container-high transition-colors" onclick="window.setTiffinState &amp;&amp; window.setTiffinState('exploded')" title="View in 3D" type="button">
<span class="material-symbols-outlined text-[18px]">view_in_ar</span>
</button>`,
  `<button class="w-full py-2.5 rounded-lg bg-primary text-on-primary font-label-md text-label-md shadow-sm hover:bg-primary-container transition-colors flex items-center justify-center gap-2" onclick="selectTiffinForBuilder('Royal', '11.99')" type="button">
              <span>Customize Royal Feast (£11.99)</span>
              <span class="material-symbols-outlined text-[18px]">arrow_forward</span>
            </button>`
);

// 5. Clean up old 3D javascript functions and add mobileNav & selectHeroDish helpers
const scriptStartNeedle = '<script>\n  let currentTierPrice = 8.99;';
const selectBuilderNeedle = '  // Pre-select tiffin from Card buttons into Configurator';

const scriptStartPos = html.indexOf(scriptStartNeedle);
const selectBuilderPos = html.indexOf(selectBuilderNeedle);

if (scriptStartPos !== -1 && selectBuilderPos !== -1) {
  const newHelperScripts = `<script>
  let currentTierPrice = 8.99;
  let currentTierName = "Classic";
  let fulfillmentCost = 0.00;

  // Toggle mobile navigation menu
  function toggleMobileNav() {
    const menu = document.getElementById('mobile-nav-menu');
    if (menu) menu.classList.toggle('hidden');
  }

  // Interactive hero dish spotlight selection
  const heroDishes = [
    {
      icon: '🫓',
      title: 'Hand-Rolled Fresh Phulkas & Salad',
      desc: 'Made fresh on tawa with pure desi ghee. Served with crisp cucumber, tomato, green chili & mango pickle.'
    },
    {
      icon: '🍛',
      title: 'Creamy Shahi Paneer & Bhindi Masala',
      desc: 'Tender cottage cheese in rich tomato-cashew makhani gravy alongside slow-roasted crispy okra masala.'
    },
    {
      icon: '🍚',
      title: 'Slow-Simmered Dal Tadka & Jeera Basmati',
      desc: 'Yellow lentils tempered with fried cumin, whole red chilies & garlic, paired with aged Basmati rice.'
    }
  ];

  function selectHeroDish(idx) {
    for (let i = 0; i < 3; i++) {
      const card = document.getElementById('hero-dish-card-' + i);
      if (card) {
        if (i === idx) {
          card.classList.add('active', 'border-2', 'border-primary');
          card.classList.remove('border-border-warm/60');
        } else {
          card.classList.remove('active', 'border-2', 'border-primary');
          card.classList.add('border-border-warm/60');
        }
      }
    }
    const spotlight = document.getElementById('hero-spotlight-desc');
    if (spotlight && heroDishes[idx]) {
      spotlight.innerHTML = \`
        <div class="flex items-center gap-3">
          <span class="text-2xl">\${heroDishes[idx].icon}</span>
          <div>
            <span class="font-bold text-xs text-primary uppercase tracking-wide">\${heroDishes[idx].title}</span>
            <p class="text-xs text-on-surface font-medium mt-0.5">\${heroDishes[idx].desc}</p>
          </div>
        </div>
        <span class="text-[11px] font-bold text-pure-veg-green bg-green-50 px-2.5 py-1 rounded-full border border-green-200 shrink-0">100% Shuddh Veg</span>
      \`;
    }
  }

  // Quick Add Classic Tiffin from Hero
  function addQuickTiffinToCart() {
    cartState.items.push({
      name: 'Classic 3-Tier Tiffin Feast',
      price: 8.99,
      qty: 1,
      details: '4x Phulkas, Shahi Paneer, Bhindi Masala, Dal Tadka & Jeera Rice'
    });
    updateCartUI();
    openCartDrawer();
  }
`;
  html = html.substring(0, scriptStartPos) + newHelperScripts + html.substring(selectBuilderPos);
  console.log('Successfully updated JavaScript helpers!');
}

fs.writeFileSync('index.html', html, 'utf8');
console.log('All changes applied cleanly to index.html!');
