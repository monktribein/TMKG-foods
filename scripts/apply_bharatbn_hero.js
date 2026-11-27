const fs = require('fs');
const path = require('path');

const indexPath = path.join(__dirname, '..', 'index.html');
let html = fs.readFileSync(indexPath, 'utf8');

// Find Section 1 start and end
const startMarker = '<!-- Section 1: Cinematic 3D Hero -->';
const endMarker = '<!-- Section 1.5: About Our Service & How Ordering Works (Explaining what this website is related to) -->';

const startIndex = html.indexOf(startMarker);
const endIndex = html.indexOf(endMarker);

if (startIndex === -1 || endIndex === -1) {
  console.error('Could not find section markers!', { startIndex, endIndex });
  process.exit(1);
}

const newHeroAndCategories = `<!-- ========================================== -->
<!-- BHARATBN-INSPIRED CENTERED HERO & QUICK-ORDER -->
<!-- ========================================== -->
<section class="relative w-full overflow-hidden bg-gradient-to-b from-amber-50/50 via-white to-amber-50/20 pt-10 pb-12 sm:pt-14 sm:pb-16 border-b border-border-warm/60">
  <!-- Subtle decorative ambient glows -->
  <div class="absolute -top-20 left-1/2 -translate-x-1/2 w-[46rem] h-64 bg-orange-100/50 rounded-full blur-3xl pointer-events-none"></div>

  <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
    
    <!-- Top Identity Pill (Exact BharatBN Directory Style) -->
    <div class="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white shadow-xs border border-amber-200/90 text-xs font-semibold text-slate-700 mb-6">
      <span class="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse"></span>
      <span class="text-slate-900 font-bold">TMKG Foods UK</span>
      <span class="text-slate-300">•</span>
      <span class="text-slate-600">Birmingham's Indian Tiffin Supplying Agency</span>
      <span class="hidden sm:inline text-slate-300">•</span>
      <span class="hidden sm:inline text-amber-700 bg-amber-50 px-2 py-0.5 rounded text-[11px] font-bold">48 Alfred Knight Way, B15 2BH</span>
    </div>

    <!-- Centered High-Impact 2-Tone Headline (Exact BharatBN Style) -->
    <h1 class="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold text-slate-900 tracking-tight leading-[1.14] max-w-4xl mx-auto">
      Authentic Indian Homestyle Tiffins.<br/>
      <span class="text-primary font-display">Delivered Warm Across Birmingham.</span>
    </h1>

    <!-- Centered Explanatory Subtitle (Clear utility in 2 lines, exact BharatBN style) -->
    <p class="mt-4 text-sm sm:text-base md:text-lg text-slate-600 max-w-3xl mx-auto leading-relaxed">
      Wholesome <strong>100% Shuddh Pure Vegetarian</strong> daily lunch &amp; dinner dabbas &mdash; hot tawa phulkas, fresh sabzi, slow-simmered dal &amp; basmati rice. Order online for <strong>doorstep delivery</strong> across Birmingham or <strong>20-min express store pickup</strong> from Park Central (B15 2BH).
    </p>

    <!-- Floating Interactive Quick-Order Bar (Exact BharatBN Search Bar Widget) -->
    <div class="mt-8 max-w-4xl mx-auto bg-white rounded-2xl sm:rounded-full shadow-lg border border-slate-200/90 p-2 sm:p-2.5 transition-all hover:shadow-xl">
      <div class="flex flex-col sm:flex-row items-stretch sm:items-center divide-y sm:divide-y-0 sm:divide-x divide-slate-100 gap-2 sm:gap-0">
        
        <!-- Segment 1: Service Type (Pickup / Delivery) -->
        <div class="flex-1 px-4 py-2 text-left">
          <div class="text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-0.5 flex items-center gap-1">
            <span class="material-symbols-outlined text-[14px] text-primary">delivery_dining</span>
            <span>Service Mode</span>
          </div>
          <div class="relative">
            <select id="quick-order-mode" class="w-full bg-transparent font-bold text-xs sm:text-sm text-slate-800 focus:outline-none cursor-pointer appearance-none pr-5 py-0.5">
              <option value="pickup" selected>🏬 Store Pickup (20 Min Free)</option>
              <option value="delivery">🛵 Doorstep Delivery (Birmingham)</option>
            </select>
            <span class="material-symbols-outlined text-[16px] text-slate-400 absolute right-0 top-1/2 -translate-y-1/2 pointer-events-none">expand_more</span>
          </div>
        </div>

        <!-- Segment 2: Meal Slot (Lunch / Dinner) -->
        <div class="flex-1 px-4 py-2 text-left">
          <div class="text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-0.5 flex items-center gap-1">
            <span class="material-symbols-outlined text-[14px] text-amber-500">schedule</span>
            <span>Meal Time</span>
          </div>
          <div class="relative">
            <select id="quick-meal-slot" class="w-full bg-transparent font-bold text-xs sm:text-sm text-slate-800 focus:outline-none cursor-pointer appearance-none pr-5 py-0.5">
              <option value="lunch" selected>☀️ Lunch (11:30 – 14:30)</option>
              <option value="dinner">🌙 Dinner (18:00 – 21:00)</option>
            </select>
            <span class="material-symbols-outlined text-[16px] text-slate-400 absolute right-0 top-1/2 -translate-y-1/2 pointer-events-none">expand_more</span>
          </div>
        </div>

        <!-- Segment 3: Tiffin Plan -->
        <div class="flex-[1.4] px-4 py-2 text-left">
          <div class="text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-0.5 flex items-center gap-1">
            <span class="material-symbols-outlined text-[14px] text-emerald-600">lunch_dining</span>
            <span>Select Tiffin</span>
          </div>
          <div class="relative">
            <select id="quick-tiffin-plan" class="w-full bg-transparent font-bold text-xs sm:text-sm text-slate-800 focus:outline-none cursor-pointer appearance-none pr-5 py-0.5">
              <option value="classic" selected>🍱 Classic 3-Tier Dabba (£8.99)</option>
              <option value="essential">🫓 Essential 2-Tier Lunch (£6.99)</option>
              <option value="royal">👑 Royal Maharaja Feast (£11.99)</option>
              <option value="jain">🌱 100% Shuddh Jain Tiffin (£8.99)</option>
              <option value="custom">🎨 Build Your Own Custom Dabba</option>
            </select>
            <span class="material-symbols-outlined text-[16px] text-slate-400 absolute right-0 top-1/2 -translate-y-1/2 pointer-events-none">expand_more</span>
          </div>
        </div>

        <!-- Action Button (Matching BharatBN's orange Search button) -->
        <div class="pt-2 sm:pt-0 sm:pl-2 shrink-0">
          <button onclick="handleQuickOrderBar()" class="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-primary hover:bg-primary-container text-white px-6 py-3 rounded-xl sm:rounded-full font-bold text-xs sm:text-sm shadow-md hover:shadow-lg transition-all active:scale-95 cursor-pointer">
            <span class="material-symbols-outlined text-[18px]">shopping_cart</span>
            <span>Order Now</span>
          </button>
        </div>

      </div>
    </div>

    <!-- Trending Now / Quick Filters (Matching BharatBN's 'Trending Now:' row) -->
    <div class="mt-4 flex flex-wrap items-center justify-center gap-2 text-xs">
      <span class="text-slate-500 font-semibold flex items-center gap-1">
        <span class="text-amber-500">🔥</span> Popular Now:
      </span>
      <button onclick="setQuickTiffin('classic')" class="px-3 py-1 rounded-full bg-white border border-slate-200 text-slate-700 hover:border-primary hover:text-primary transition-all shadow-2xs font-medium cursor-pointer">
        🍱 Classic 3-Tier (£8.99)
      </button>
      <button onclick="setQuickTiffin('weekly')" class="px-3 py-1 rounded-full bg-white border border-slate-200 text-slate-700 hover:border-primary hover:text-primary transition-all shadow-2xs font-medium cursor-pointer">
        🎓 Student Weekly (-15%)
      </button>
      <button onclick="setQuickTiffin('essential')" class="px-3 py-1 rounded-full bg-white border border-slate-200 text-slate-700 hover:border-primary hover:text-primary transition-all shadow-2xs font-medium cursor-pointer">
        🫓 Essential Lunch (£6.99)
      </button>
      <button onclick="setQuickTiffin('jain')" class="px-3 py-1 rounded-full bg-white border border-slate-200 text-slate-700 hover:border-primary hover:text-primary transition-all shadow-2xs font-medium cursor-pointer">
        🌱 100% Shuddh Jain
      </button>
      <button onclick="setQuickTiffin('pickup')" class="px-3 py-1 rounded-full bg-white border border-slate-200 text-slate-700 hover:border-primary hover:text-primary transition-all shadow-2xs font-medium cursor-pointer">
        🏬 20m Park Central Pickup
      </button>
    </div>

  </div>
</section>

<!-- ========================================== -->
<!-- BHARATBN-STYLE CATEGORIES SECTION -->
<!-- ========================================== -->
<section class="w-full py-10 bg-white border-b border-border-warm/60">
  <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    
    <!-- Header with orange/red underline accent bar (Exact BharatBN Style) -->
    <div class="flex items-end justify-between mb-6 pb-2 border-b border-slate-100">
      <div>
        <h2 class="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">Categories</h2>
        <div class="h-1 w-12 bg-primary rounded-full mt-1.5"></div>
      </div>
      <a href="#signature-tiffins" class="text-xs sm:text-sm font-bold text-primary hover:underline flex items-center gap-1 group">
        <span>View Full Menu</span>
        <span class="material-symbols-outlined text-[16px] group-hover:translate-x-1 transition-transform">arrow_forward</span>
      </a>
    </div>

    <!-- 5 Visual Horizontal Cards (Exact BharatBN Categories Row) -->
    <div class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3.5 sm:gap-4">
      
      <!-- Category 1: Daily 3-Tier Dabba -->
      <a href="#signature-tiffins" class="group relative rounded-2xl overflow-hidden shadow-sm hover:shadow-md border border-slate-200/80 bg-paper-card transition-all flex flex-col">
        <div class="relative h-36 sm:h-40 overflow-hidden bg-slate-100">
          <img src="images/curry-tier.jpg" alt="Daily 3-Tier Tiffin" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"/>
          <div class="absolute inset-0 bg-gradient-to-t from-black/75 via-black/25 to-transparent"></div>
          <span class="absolute top-2 left-2 bg-primary text-white text-[10px] font-bold px-2 py-0.5 rounded shadow-xs">Most Popular</span>
          <div class="absolute bottom-2.5 left-2.5 right-2.5 text-white">
            <h3 class="font-bold text-sm sm:text-base leading-tight drop-shadow-xs">Daily 3-Tier Dabba</h3>
            <p class="text-[11px] text-white/85 font-medium">From £8.99 • Complete Meal</p>
          </div>
        </div>
        <div class="p-2.5 bg-white flex items-center justify-between text-[11px] text-slate-600 font-medium">
          <span>Phulkas + 2 Sabzis + Dal</span>
          <span class="text-primary font-bold">Order →</span>
        </div>
      </a>

      <!-- Category 2: Build Your Own Dabba -->
      <a href="#build-tiffin" class="group relative rounded-2xl overflow-hidden shadow-sm hover:shadow-md border border-slate-200/80 bg-paper-card transition-all flex flex-col">
        <div class="relative h-36 sm:h-40 overflow-hidden bg-slate-100">
          <img src="images/phulkas-tier.jpg" alt="Build Your Own Tiffin" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"/>
          <div class="absolute inset-0 bg-gradient-to-t from-black/75 via-black/25 to-transparent"></div>
          <span class="absolute top-2 left-2 bg-amber-600 text-white text-[10px] font-bold px-2 py-0.5 rounded shadow-xs">Custom</span>
          <div class="absolute bottom-2.5 left-2.5 right-2.5 text-white">
            <h3 class="font-bold text-sm sm:text-base leading-tight drop-shadow-xs">Build Your Dabba</h3>
            <p class="text-[11px] text-white/85 font-medium">100% Personalised</p>
          </div>
        </div>
        <div class="p-2.5 bg-white flex items-center justify-between text-[11px] text-slate-600 font-medium">
          <span>Pick rotis, curries & dal</span>
          <span class="text-primary font-bold">Build →</span>
        </div>
      </a>

      <!-- Category 3: Weekly Meal Plans -->
      <a href="#weekly-plans" class="group relative rounded-2xl overflow-hidden shadow-sm hover:shadow-md border border-slate-200/80 bg-paper-card transition-all flex flex-col">
        <div class="relative h-36 sm:h-40 overflow-hidden bg-slate-100">
          <img src="images/dalrice-tier.jpg" alt="Weekly Tiffin Subscription" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"/>
          <div class="absolute inset-0 bg-gradient-to-t from-black/75 via-black/25 to-transparent"></div>
          <span class="absolute top-2 left-2 bg-emerald-600 text-white text-[10px] font-bold px-2 py-0.5 rounded shadow-xs">Save 15%</span>
          <div class="absolute bottom-2.5 left-2.5 right-2.5 text-white">
            <h3 class="font-bold text-sm sm:text-base leading-tight drop-shadow-xs">Weekly Meal Plan</h3>
            <p class="text-[11px] text-white/85 font-medium">5 or 7 Days Subscription</p>
          </div>
        </div>
        <div class="p-2.5 bg-white flex items-center justify-between text-[11px] text-slate-600 font-medium">
          <span>Free Daily Delivery</span>
          <span class="text-primary font-bold">Subscribe →</span>
        </div>
      </a>

      <!-- Category 4: Pure Jain Tiffins -->
      <a href="#signature-tiffins" class="group relative rounded-2xl overflow-hidden shadow-sm hover:shadow-md border border-slate-200/80 bg-paper-card transition-all flex flex-col">
        <div class="relative h-36 sm:h-40 overflow-hidden bg-slate-100">
          <img src="images/curry-tier.jpg" alt="100% Shuddh Jain Tiffin" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"/>
          <div class="absolute inset-0 bg-gradient-to-t from-black/75 via-black/25 to-transparent"></div>
          <span class="absolute top-2 left-2 bg-emerald-700 text-white text-[10px] font-bold px-2 py-0.5 rounded shadow-xs">100% Jain</span>
          <div class="absolute bottom-2.5 left-2.5 right-2.5 text-white">
            <h3 class="font-bold text-sm sm:text-base leading-tight drop-shadow-xs">Shuddh Jain Food</h3>
            <p class="text-[11px] text-white/85 font-medium">No Onion • No Garlic</p>
          </div>
        </div>
        <div class="p-2.5 bg-white flex items-center justify-between text-[11px] text-slate-600 font-medium">
          <span>Pure Sattvic Ghee Meals</span>
          <span class="text-primary font-bold">View →</span>
        </div>
      </a>

      <!-- Category 5: Express Store Pickup -->
      <a href="#pickup-delivery" class="group relative rounded-2xl overflow-hidden shadow-sm hover:shadow-md border border-slate-200/80 bg-paper-card transition-all flex flex-col col-span-2 sm:col-span-1">
        <div class="relative h-36 sm:h-40 overflow-hidden bg-slate-100">
          <img src="images/phulkas-tier.jpg" alt="Express Store Pickup" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"/>
          <div class="absolute inset-0 bg-gradient-to-t from-black/75 via-black/25 to-transparent"></div>
          <span class="absolute top-2 left-2 bg-blue-600 text-white text-[10px] font-bold px-2 py-0.5 rounded shadow-xs">Park Central</span>
          <div class="absolute bottom-2.5 left-2.5 right-2.5 text-white">
            <h3 class="font-bold text-sm sm:text-base leading-tight drop-shadow-xs">20m Store Pickup</h3>
            <p class="text-[11px] text-white/85 font-medium">48 Alfred Knight Way</p>
          </div>
        </div>
        <div class="p-2.5 bg-white flex items-center justify-between text-[11px] text-slate-600 font-medium">
          <span>Ready Hot in 20 Mins</span>
          <span class="text-primary font-bold">Map →</span>
        </div>
      </a>

    </div>

  </div>
</section>

`;

html = html.substring(0, startIndex) + newHeroAndCategories + html.substring(endIndex);

// Add the JS handlers for quick-order bar and quick tags
const jsHandlers = `
  // BharatBN Quick-Order and Tag Handlers
  function setQuickTiffin(type) {
    const select = document.getElementById('quick-tiffin-plan');
    if (type === 'classic') {
      if (select) select.value = 'classic';
      handleQuickOrderBar();
    } else if (type === 'essential') {
      if (select) select.value = 'essential';
      handleQuickOrderBar();
    } else if (type === 'jain') {
      if (select) select.value = 'jain';
      handleQuickOrderBar();
    } else if (type === 'weekly') {
      const sec = document.getElementById('weekly-plans');
      if (sec) sec.scrollIntoView({ behavior: 'smooth' });
    } else if (type === 'pickup') {
      const sec = document.getElementById('pickup-delivery');
      if (sec) sec.scrollIntoView({ behavior: 'smooth' });
    }
  }

  function handleQuickOrderBar() {
    const modeEl = document.getElementById('quick-order-mode');
    const slotEl = document.getElementById('quick-meal-slot');
    const planEl = document.getElementById('quick-tiffin-plan');

    const mode = modeEl ? modeEl.value : 'pickup';
    const slot = slotEl ? slotEl.value : 'lunch';
    const plan = planEl ? planEl.value : 'classic';

    if (plan === 'custom') {
      const buildSection = document.getElementById('build-tiffin');
      if (buildSection) buildSection.scrollIntoView({ behavior: 'smooth' });
      return;
    }

    let itemName = 'Classic 3-Tier Tiffin Feast';
    let itemPrice = 8.99;
    let itemDetails = '4x Phulkas, Shahi Paneer, Bhindi Masala, Dal Tadka & Jeera Rice';

    if (plan === 'essential') {
      itemName = 'Essential 2-Tier Tiffin';
      itemPrice = 6.99;
      itemDetails = '3x Phulkas, Seasonal Aloo Gobi Matar, Dal Tadka & Steamed Rice';
    } else if (plan === 'royal') {
      itemName = 'Royal Maharaja Feast';
      itemPrice = 11.99;
      itemDetails = '2x Thepla, 2x Ghee Roti, Paneer Butter Masala, Surati Undhiyu, Saffron Pulao, Gulab Jamun';
    } else if (plan === 'jain') {
      itemName = '100% Shuddh Jain Tiffin';
      itemPrice = 8.99;
      itemDetails = 'Strictly No Onion/Garlic • 4x Phulkas, Jain Paneer Sabzi, Jain Yellow Dal & Jeera Rice';
    }

    const slotLabel = slot === 'lunch' ? 'Lunch (11:30–14:30)' : 'Dinner (18:00–21:00)';
    const modeLabel = mode === 'pickup' ? 'Park Central Pickup (20 Min)' : 'Doorstep Delivery';

    cartState.items.push({
      name: itemName,
      price: itemPrice,
      qty: 1,
      details: \`\${itemDetails} • \${slotLabel} • \${modeLabel}\`
    });

    updateCartUI();
    openCartDrawer();
  }
`;

// Insert jsHandlers before `// Quick Add Classic Tiffin from Hero` or at appropriate place
if (html.includes('function addQuickTiffinToCart()')) {
  html = html.replace('function addQuickTiffinToCart()', jsHandlers + '\n  function addQuickTiffinToCart()');
} else {
  html = html.replace('</script>', jsHandlers + '\n</script>');
}

fs.writeFileSync(indexPath, html, 'utf8');
console.log('Successfully applied BharatBN-style hero and categories to index.html!');
