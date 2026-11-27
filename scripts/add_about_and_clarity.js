const fs = require('fs');

let html = fs.readFileSync('index.html', 'utf8');

// 1. Update Navbar to include "About Service" link
html = html.replace(
  `<div class="hidden lg:flex items-center gap-6 text-sm font-semibold text-on-surface">
        <a href="#signature-tiffins" class="hover:text-primary transition-colors">Our Tiffins</a>`,
  `<div class="hidden lg:flex items-center gap-6 text-sm font-semibold text-on-surface">
        <a href="#about-tiffin-service" class="hover:text-primary transition-colors">About Us</a>
        <a href="#signature-tiffins" class="hover:text-primary transition-colors">Our Tiffins</a>`
);

// Mobile menu as well
html = html.replace(
  `<div id="mobile-nav-menu" class="hidden lg:hidden bg-paper-card border-t border-border-warm px-4 py-3 space-y-2">
      <a href="#signature-tiffins"`,
  `<div id="mobile-nav-menu" class="hidden lg:hidden bg-paper-card border-t border-border-warm px-4 py-3 space-y-2">
      <a href="#about-tiffin-service" onclick="toggleMobileNav()" class="block py-2 text-sm font-semibold text-on-surface hover:text-primary">About TMKG Tiffin Service</a>
      <a href="#signature-tiffins"`
);

// 2. Enhance Section 1 Hero Narrative to clearly state what the website and service is
const oldHeroLeft = `<!-- Left Hero Narrative (5 Cols) -->
<div class="lg:col-span-5 flex flex-col space-y-space-md text-left">
<div class="inline-flex items-center gap-2 self-start px-3 py-1 rounded-full bg-paper-card shadow-sm text-label-md font-label-md text-secondary">
<span class="material-symbols-outlined text-[16px] text-hygiene-gold">award_star</span>
<span>Park Central, Birmingham • Handcrafted Fresh Daily</span>
</div>
<h1 class="font-display text-display text-on-surface leading-[1.08] tracking-tight">
            Good Food.<br/>
<span class="text-primary italic font-serif">Your Way.</span><br/>
            Every Day.
          </h1>
<p class="font-body-lg text-body-lg text-ink-muted max-w-xl">
            Freshly prepared Indian homestyle meals, thoughtfully packed in insulated multi-tier stainless steel tiffins and delivered warm to your doorstep. Build your custom dabba or choose our daily artisan menu.
          </p>
<!-- CTAs -->
<div class="flex flex-wrap items-center gap-space-sm pt-space-xs">
<a class="inline-flex items-center justify-center gap-2 px-space-lg py-3.5 rounded-lg bg-primary text-on-primary font-label-lg text-label-lg shadow-md hover:bg-primary-container hover:shadow-lg transition-all active:translate-y-0.5" href="#build-tiffin">
<span>BUILD YOUR TIFFIN</span>
<span class="material-symbols-outlined text-[18px]">arrow_forward</span>
</a>
<a class="inline-flex items-center justify-center gap-2 px-space-lg py-3.5 rounded-lg bg-paper-subtle text-on-surface font-label-lg text-label-lg shadow-sm hover:bg-surface-container-high transition-all" href="#signature-tiffins">
<span>EXPLORE OUR MENU</span>
<span class="material-symbols-outlined text-[18px]">restaurant_menu</span>
</a>
</div>
<!-- Trust Signals -->
<div class="grid grid-cols-3 gap-space-sm pt-space-md border-t border-border-warm/60">
<div class="flex flex-col">
<span class="font-price-lg text-price-lg text-primary">£6.99</span>
<span class="font-body-sm text-body-sm text-ink-muted">Tiffins starting from</span>
</div>
<div class="flex flex-col">
<span class="font-price-lg text-price-lg text-pure-veg-green">20 Min</span>
<span class="font-body-sm text-body-sm text-ink-muted">Express store pickup</span>
</div>
<div class="flex flex-col">
<span class="font-price-lg text-price-lg text-secondary">Zero</span>
<span class="font-body-sm text-body-sm text-ink-muted">Preservatives or soda</span>
</div>
</div>
</div>`;

const newHeroLeft = `<!-- Left Hero Narrative (5 Cols) - Clear Brand & Service Explanation -->
<div class="lg:col-span-5 flex flex-col space-y-4 text-left">
  
  <!-- Clear Business Identity Badge -->
  <div class="inline-flex items-center gap-2 self-start px-3.5 py-1 rounded-full bg-paper-card shadow-xs border border-border-warm text-xs font-semibold text-secondary">
    <span class="w-2 h-2 rounded-full bg-pure-veg-green animate-pulse"></span>
    <span>TMKG Foods UK • Birmingham Indian Tiffin Agency</span>
  </div>

  <!-- Crystal Clear Value Proposition Headline -->
  <h1 class="font-display text-3xl sm:text-4xl lg:text-5xl text-on-surface leading-[1.12] tracking-tight font-bold">
    Authentic Indian Homestyle Tiffins<br/>
    <span class="text-primary italic font-serif">Delivered Warm Across Birmingham.</span>
  </h1>

  <!-- Explicit Company & Service Description -->
  <p class="font-body-md text-sm sm:text-base text-ink-muted max-w-xl leading-relaxed">
    <strong>TMKG Foods UK Private Limited</strong> is Birmingham’s dedicated tiffin supplying agency. We cook wholesome, 100% Shuddh Pure Vegetarian homestyle North &amp; Gujarati Indian meals daily — available for online ordering with <strong>Doorstep Delivery</strong> or <strong>20-Minute Express Store Pickup</strong> from Park Central (B15 2BH).
  </p>

  <!-- Quick Service Pillars (What you get here) -->
  <div class="grid grid-cols-2 gap-2 pt-1 text-xs text-on-surface">
    <div class="flex items-center gap-2 bg-paper-card p-2 rounded-lg border border-border-warm/60 shadow-xs">
      <span class="text-lg">🍱</span>
      <div>
        <span class="font-bold block">Daily Lunch &amp; Dinner</span>
        <span class="text-ink-muted text-[11px]">Rotis, Sabzis, Dal &amp; Rice</span>
      </div>
    </div>
    <div class="flex items-center gap-2 bg-paper-card p-2 rounded-lg border border-border-warm/60 shadow-xs">
      <span class="text-lg">🛵</span>
      <div>
        <span class="font-bold block">Delivery or Pickup</span>
        <span class="text-ink-muted text-[11px]">Doorstep or 20m Collection</span>
      </div>
    </div>
    <div class="flex items-center gap-2 bg-paper-card p-2 rounded-lg border border-border-warm/60 shadow-xs">
      <span class="text-lg">🌿</span>
      <div>
        <span class="font-bold block">100% Shuddh Pure Veg</span>
        <span class="text-ink-muted text-[11px]">No soda, Jain friendly</span>
      </div>
    </div>
    <div class="flex items-center gap-2 bg-paper-card p-2 rounded-lg border border-border-warm/60 shadow-xs">
      <span class="text-lg">🎓</span>
      <div>
        <span class="font-bold block">Student &amp; Work Plans</span>
        <span class="text-ink-muted text-[11px]">Starting from £6.99/meal</span>
      </div>
    </div>
  </div>

  <!-- Action CTAs -->
  <div class="flex flex-wrap items-center gap-3 pt-2">
    <a class="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-primary text-on-primary font-bold text-xs sm:text-sm shadow-md hover:bg-primary-container hover:shadow-lg transition-all active:translate-y-0.5" href="#signature-tiffins">
      <span>ORDER A TIFFIN BOX</span>
      <span class="material-symbols-outlined text-[16px]">arrow_forward</span>
    </a>
    <a class="inline-flex items-center justify-center gap-1.5 px-4 py-3 rounded-lg bg-paper-subtle text-on-surface font-semibold text-xs sm:text-sm shadow-xs hover:bg-surface-container-high transition-all" href="#about-tiffin-service">
      <span class="material-symbols-outlined text-[16px] text-secondary">info</span>
      <span>HOW IT WORKS</span>
    </a>
  </div>

  <!-- Trust Signals -->
  <div class="grid grid-cols-3 gap-3 pt-3 border-t border-border-warm/60">
    <div class="flex flex-col">
      <span class="font-price-lg text-price-lg text-primary font-bold">£6.99</span>
      <span class="font-body-sm text-xs text-ink-muted">Tiffins starting from</span>
    </div>
    <div class="flex flex-col">
      <span class="font-price-lg text-price-lg text-pure-veg-green font-bold">20 Min</span>
      <span class="font-body-sm text-xs text-ink-muted">Express store pickup</span>
    </div>
    <div class="flex flex-col">
      <span class="font-price-lg text-price-lg text-secondary font-bold">Zero</span>
      <span class="font-body-sm text-xs text-ink-muted">Preservatives or soda</span>
    </div>
  </div>

</div>`;

html = html.replace(oldHeroLeft, newHeroLeft);

// 3. Add the dedicated "About TMKG Foods UK & How Our Tiffin Service Works" Section right below Section 1
const heroSectionEnd = `</div>
</div>
</div>
</section>`;

const aboutSection = `</div>
</div>
</div>
</section>

<!-- Section 1.5: About Our Service & How Ordering Works (Explaining what this website is related to) -->
<section class="w-full py-12 md:py-16 bg-white border-y border-border-warm scroll-mt-28 md:scroll-mt-32" id="about-tiffin-service">
  <div class="max-w-7xl mx-auto px-4 md:px-8">
    
    <!-- Section Header -->
    <div class="text-center max-w-3xl mx-auto mb-10">
      <span class="text-xs font-bold uppercase tracking-widest text-primary bg-primary/10 px-3.5 py-1 rounded-full">About TMKG Foods UK</span>
      <h2 class="font-headline-lg text-2xl md:text-3xl text-on-surface mt-2.5 font-bold">
        Birmingham's Dedicated Indian Tiffin Supplying Agency
      </h2>
      <p class="text-sm md:text-base text-ink-muted mt-2 leading-relaxed">
        Missing authentic home-cooked food? <strong>TMKG Foods UK Private Limited</strong> was founded to provide freshly prepared, hygienic, and affordable Indian homestyle "Ghar Ka Khana" to university students, NHS healthcare workers, office professionals, and families across Birmingham.
      </p>
    </div>

    <!-- 4 Key Pillars of What We Do -->
    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
      <div class="bg-paper-base p-5 rounded-xl border border-border-warm hover:shadow-md transition-all">
        <div class="w-11 h-11 rounded-full bg-primary/10 text-primary flex items-center justify-center text-2xl mb-3">
          🛵
        </div>
        <h3 class="font-bold text-sm text-on-surface mb-1.5">Pick Up or Doorstep Delivery</h3>
        <p class="text-xs text-ink-muted leading-relaxed">
          Order online easily! Pick up fresh in 20 minutes from our kitchen counter at <strong>48 Alfred Knight Way, Park Central (B15 2BH)</strong> or get prompt delivery to your doorstep.
        </p>
      </div>

      <div class="bg-paper-base p-5 rounded-xl border border-border-warm hover:shadow-md transition-all">
        <div class="w-11 h-11 rounded-full bg-emerald-100 text-pure-veg-green flex items-center justify-center text-2xl mb-3">
          🌱
        </div>
        <h3 class="font-bold text-sm text-on-surface mb-1.5">100% Shuddh Vegetarian</h3>
        <p class="text-xs text-ink-muted leading-relaxed">
          Prepared in a strictly vegetarian commercial kitchen using pure desi ghee and hand-ground whole spices. <strong>Jain options</strong> (no onion, no garlic) available daily.
        </p>
      </div>

      <div class="bg-paper-base p-5 rounded-xl border border-border-warm hover:shadow-md transition-all">
        <div class="w-11 h-11 rounded-full bg-amber-100 text-hygiene-gold flex items-center justify-center text-2xl mb-3">
          🍱
        </div>
        <h3 class="font-bold text-sm text-on-surface mb-1.5">Authentic 3-Tier Dabba</h3>
        <p class="text-xs text-ink-muted leading-relaxed">
          Thoughtfully packed in reusable, food-grade thermal stainless steel tiffins that lock in heat and aroma, keeping rotis soft, dals hot, and salads crisp.
        </p>
      </div>

      <div class="bg-paper-base p-5 rounded-xl border border-border-warm hover:shadow-md transition-all">
        <div class="w-11 h-11 rounded-full bg-blue-100 text-blue-700 flex items-center justify-center text-2xl mb-3">
          🗓️
        </div>
        <h3 class="font-bold text-sm text-on-surface mb-1.5">Flexible Daily &amp; Weekly Plans</h3>
        <p class="text-xs text-ink-muted leading-relaxed">
          Order a single meal whenever you need, or choose our flexible 5-day / 7-day student &amp; office meal subscriptions to save 15% with free delivery.
        </p>
      </div>
    </div>

    <!-- 3 Simple Steps: How Online Tiffin Ordering Works -->
    <div class="bg-paper-subtle rounded-2xl p-6 md:p-8 border border-border-warm">
      <div class="text-center mb-6">
        <span class="text-xs font-bold uppercase tracking-widest text-secondary">Simple 3-Step Process</span>
        <h3 class="text-lg md:text-xl font-bold text-on-surface mt-1">How Our Tiffin Service Works</h3>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div class="flex items-start gap-4 bg-paper-card p-4 rounded-xl shadow-xs border border-border-warm/70">
          <span class="w-9 h-9 rounded-full bg-primary text-white font-bold flex items-center justify-center shrink-0 text-sm">1</span>
          <div>
            <h4 class="font-bold text-sm text-on-surface">1. Select Your Tiffin Box</h4>
            <p class="text-xs text-ink-muted mt-1 leading-relaxed">Choose from our daily signature meals — Essential (£6.99), Classic 3-Tier (£8.99), or Royal Feast (£11.99) — or build your own custom combination.</p>
          </div>
        </div>

        <div class="flex items-start gap-4 bg-paper-card p-4 rounded-xl shadow-xs border border-border-warm/70">
          <span class="w-9 h-9 rounded-full bg-primary text-white font-bold flex items-center justify-center shrink-0 text-sm">2</span>
          <div>
            <h4 class="font-bold text-sm text-on-surface">2. Choose Delivery or Store Pickup</h4>
            <p class="text-xs text-ink-muted mt-1 leading-relaxed">Select Free Store Pickup (ready in 20m from Park Central B15) or Doorstep Delivery for lunch (11:30–14:30) or dinner (18:00–21:00).</p>
          </div>
        </div>

        <div class="flex items-start gap-4 bg-paper-card p-4 rounded-xl shadow-xs border border-border-warm/70">
          <span class="w-9 h-9 rounded-full bg-primary text-white font-bold flex items-center justify-center shrink-0 text-sm">3</span>
          <div>
            <h4 class="font-bold text-sm text-on-surface">3. Enjoy Steaming Homestyle Food</h4>
            <p class="text-xs text-ink-muted mt-1 leading-relaxed">Order easily online or via WhatsApp. Your wholesome homemade food arrives steaming hot in authentic thermal insulated containers!</p>
          </div>
        </div>
      </div>

      <!-- Kitchen Location & Contact Strip -->
      <div class="mt-6 pt-4 border-t border-border-warm/80 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-ink-muted">
        <div class="flex items-center gap-2">
          <span class="material-symbols-outlined text-[18px] text-primary">storefront</span>
          <span><strong>Kitchen &amp; Pickup Counter:</strong> 48 Alfred Knight Way, Park Central, Birmingham, B15 2BH</span>
        </div>
        <div class="flex items-center gap-3">
          <a href="https://wa.me/447557657304" target="_blank" class="text-primary font-bold hover:underline flex items-center gap-1">
            <span>WhatsApp Quick Help: 07557 657304</span>
            <span class="material-symbols-outlined text-[14px]">arrow_forward</span>
          </a>
        </div>
      </div>
    </div>

  </div>
</section>`;

html = html.replace(heroSectionEnd, aboutSection);

fs.writeFileSync('index.html', html, 'utf8');
console.log('Successfully enhanced Hero and added About TMKG Tiffin Service Section!');
