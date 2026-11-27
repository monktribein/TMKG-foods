/**
 * TMKG Foods UK Private Limited - Main Application Logic (Light Culinary Edition)
 * 48 Alfred Knight Way, Park Central, Birmingham, B15 2BH
 */

document.addEventListener("DOMContentLoaded", () => {
  // Application State
  const state = {
    tiffin3D: null,
    orderType: "delivery", // "delivery" | "pickup"
    deliveryPostcode: "B15",
    currentZone: null,
    activeDay: getCurrentDayKey(),
    activeMealTime: "lunch", // "lunch" | "dinner"
    subscriptionPeriod: "single", // "single" | "weekly" | "monthly"
    cart: []
  };

  function getCurrentDayKey() {
    const dayIndex = new Date().getDay();
    const map = { 1: "monday", 2: "tuesday", 3: "wednesday", 4: "thursday", 5: "friday" };
    return map[dayIndex] || "monday";
  }

  // Audio feedback synthesizer for 3D realism
  const soundFX = {
    enabled: true,
    ctx: null,
    init() {
      try {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (AudioCtx) this.ctx = new AudioCtx();
      } catch (e) {
        this.enabled = false;
      }
    },
    playMetallicClink() {
      if (!this.enabled || !this.ctx) return;
      try {
        if (this.ctx.state === "suspended") this.ctx.resume();
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = "sine";
        osc.frequency.setValueAtTime(820, this.ctx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(1240, this.ctx.currentTime + 0.08);
        osc.frequency.exponentialRampToValueAtTime(440, this.ctx.currentTime + 0.22);

        gain.gain.setValueAtTime(0.12, this.ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + 0.25);

        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start();
        osc.stop(this.ctx.currentTime + 0.26);
      } catch (e) {}
    },
    playPop() {
      if (!this.enabled || !this.ctx) return;
      try {
        if (this.ctx.state === "suspended") this.ctx.resume();
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = "triangle";
        osc.frequency.setValueAtTime(420, this.ctx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(880, this.ctx.currentTime + 0.12);

        gain.gain.setValueAtTime(0.15, this.ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + 0.16);

        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start();
        osc.stop(this.ctx.currentTime + 0.18);
      } catch (e) {}
    }
  };

  soundFX.init();

  // 1. Initialize 3D Tiffin Visualizer
  function init3D() {
    try {
      if (typeof Tiffin3DVisualizer !== "undefined") {
        state.tiffin3D = new Tiffin3DVisualizer("tiffin-3d-canvas");
        setup3DControls();
      }
    } catch (err) {
      console.warn("WebGL or Three.js error:", err);
    }
  }

  // 2. Setup 3D Control Buttons & Events
  function setup3DControls() {
    const unstackBtn = document.getElementById("btn-unstack-3d");
    const rotateBtn = document.getElementById("btn-rotate-3d");
    const finishBtns = document.querySelectorAll("[data-finish]");
    const tierPills = document.querySelectorAll("[data-tier-focus]");

    if (unstackBtn) {
      unstackBtn.addEventListener("click", () => {
        if (!state.tiffin3D) return;
        soundFX.playMetallicClink();
        state.tiffin3D.toggleUnstack();
      });
    }

    if (rotateBtn) {
      rotateBtn.addEventListener("click", () => {
        if (!state.tiffin3D) return;
        state.tiffin3D.isAutoRotating = !state.tiffin3D.isAutoRotating;
        rotateBtn.classList.toggle("bg-stone-900", state.tiffin3D.isAutoRotating);
        rotateBtn.classList.toggle("text-white", state.tiffin3D.isAutoRotating);
      });
    }

    finishBtns.forEach(btn => {
      btn.addEventListener("click", () => {
        const finish = btn.getAttribute("data-finish");
        if (state.tiffin3D) {
          soundFX.playMetallicClink();
          state.tiffin3D.setFinish(finish);
        }
        finishBtns.forEach(b => {
          b.classList.remove("border-orange-600", "bg-orange-50", "text-orange-700", "font-bold");
          b.classList.add("text-stone-600", "bg-white");
        });
        btn.classList.add("border-orange-600", "bg-orange-50", "text-orange-700", "font-bold");
        btn.classList.remove("text-stone-600", "bg-white");
      });
    });

    tierPills.forEach(pill => {
      pill.addEventListener("click", () => {
        const tierNum = parseInt(pill.getAttribute("data-tier-focus"), 10);
        if (state.tiffin3D) {
          soundFX.playMetallicClink();
          state.tiffin3D.focusTier(tierNum);
        }
        updateTierInfoCard(tierNum);
      });
    });

    const btnSoundToggle = document.getElementById("btn-sound-toggle");
    if (btnSoundToggle) {
      btnSoundToggle.addEventListener("click", () => {
        soundFX.enabled = !soundFX.enabled;
        btnSoundToggle.classList.toggle("text-orange-600", soundFX.enabled);
        btnSoundToggle.classList.toggle("text-stone-400", !soundFX.enabled);
        btnSoundToggle.innerHTML = soundFX.enabled
          ? `<i data-lucide="volume-2" class="w-3.5 h-3.5"></i>`
          : `<i data-lucide="volume-x" class="w-3.5 h-3.5"></i>`;
        if (window.lucide) window.lucide.createIcons();
      });
    }

    window.addEventListener("tiffin-view-changed", e => {
      if (unstackBtn) {
        unstackBtn.innerHTML = e.detail.isUnstacked
          ? `<i data-lucide="layers" class="w-4 h-4"></i> Stack Tiffins`
          : `<i data-lucide="sparkles" class="w-4 h-4"></i> Open Tiffins & View Inside`;
        if (window.lucide) window.lucide.createIcons();
      }
    });

    window.addEventListener("tiffin-tier-selected", e => {
      updateTierInfoCard(e.detail.tierNumber);
    });
  }

  function updateTierInfoCard(tierNumber) {
    const tierData = TMKG_CONFIG.tiffinTiersDetail.find(t => t.tierNumber === tierNumber);
    if (!tierData) return;

    const titleEl = document.getElementById("tier-info-title");
    const badgeEl = document.getElementById("tier-info-badge");
    const descEl = document.getElementById("tier-info-desc");
    const tempEl = document.getElementById("tier-info-temp");
    const calEl = document.getElementById("tier-info-cal");

    if (titleEl) titleEl.textContent = tierData.name;
    if (badgeEl) badgeEl.textContent = tierData.badge;
    if (descEl) descEl.textContent = tierData.contents;
    if (tempEl) tempEl.textContent = tierData.temperature;
    if (calEl) calEl.textContent = tierData.nutrition;

    document.querySelectorAll("[data-tier-focus]").forEach(p => {
      const pNum = parseInt(p.getAttribute("data-tier-focus"), 10);
      p.classList.toggle("tier-card-active", pNum === tierNumber);
    });
  }

  // 3. Render 3 Tiffin Systems (Plans) in Light Theme
  function renderTiffinSystems() {
    const container = document.getElementById("tiffin-systems-grid");
    if (!container) return;

    container.innerHTML = TMKG_CONFIG.tiffinSystems
      .map(system => {
        let displayPrice = system.price;
        let periodLabel = "per single meal";
        let savingBadge = "";

        if (state.subscriptionPeriod === "weekly") {
          displayPrice = system.weeklyPrice;
          periodLabel = "5 days (Mon–Fri)";
          savingBadge = `<span class="bg-emerald-100 text-emerald-800 text-xs px-2.5 py-0.5 rounded-full font-bold">Save 8%</span>`;
        } else if (state.subscriptionPeriod === "monthly") {
          displayPrice = system.monthlyPrice;
          periodLabel = "20 days (Full Month)";
          savingBadge = `<span class="bg-emerald-100 text-emerald-800 text-xs px-2.5 py-0.5 rounded-full font-bold">Save 15%</span>`;
        }

        return `
        <div class="light-card rounded-3xl p-6 sm:p-8 flex flex-col justify-between relative ${
          system.popular ? "ring-2 ring-orange-600 shadow-xl" : ""
        }">
          ${
            system.popular
              ? `<div class="absolute -top-3 left-1/2 -translate-x-1/2 bg-orange-600 text-white font-bold text-xs uppercase px-4 py-1 rounded-full shadow-md flex items-center gap-1.5"><i data-lucide="crown" class="w-3.5 h-3.5"></i> Most Popular Choice</div>`
              : ""
          }

          <div>
            <div class="flex items-center justify-between gap-2 mb-3 mt-1">
              <span class="text-xs font-bold px-3 py-1 rounded-full bg-stone-100 text-stone-700 border border-stone-200">${
                system.badge
              }</span>
              ${savingBadge}
            </div>

            <h3 class="text-2xl font-bold text-stone-900">${system.title}</h3>
            <p class="text-sm text-stone-600 mt-1 mb-5">${system.subtitle}</p>

            <div class="mb-6 p-4 rounded-2xl bg-stone-50 border border-stone-200">
              <div class="flex items-baseline gap-2">
                <span class="text-3xl sm:text-4xl font-extrabold text-stone-900">£${displayPrice.toFixed(2)}</span>
                <span class="text-xs text-stone-500 font-semibold">${periodLabel}</span>
              </div>
              <p class="text-xs text-orange-700 font-medium mt-1 flex items-center gap-1.5">
                <i data-lucide="box" class="w-3.5 h-3.5 text-orange-600"></i> ${system.tierDescription}
              </p>
            </div>

            <div class="space-y-3 mb-8 text-sm text-stone-700">
              ${system.includes
                .map(
                  inc => `
                <div class="flex items-start gap-2.5">
                  <i data-lucide="check" class="w-4 h-4 text-emerald-600 shrink-0 mt-0.5 stroke-[2.5]"></i>
                  <span class="leading-relaxed">${inc}</span>
                </div>
              `
                )
                .join("")}
            </div>
          </div>

          <div class="space-y-2.5 pt-4 border-t border-stone-100">
            <button class="btn-add-system w-full py-3.5 px-5 rounded-2xl font-bold text-white bg-orange-600 hover:bg-orange-700 shadow-md shadow-orange-600/20 transition-all flex items-center justify-center gap-2 active:scale-95" 
              data-system-id="${system.id}">
              <i data-lucide="shopping-bag" class="w-4 h-4"></i> Add to Order
            </button>
            <button class="btn-customize-system w-full py-2.5 px-4 rounded-xl text-xs font-semibold text-stone-600 hover:text-stone-900 hover:bg-stone-100 transition-all flex items-center justify-center gap-1.5"
              data-system-id="${system.id}">
              <i data-lucide="sliders" class="w-3.5 h-3.5"></i> Customise Curries & Breads
            </button>
          </div>
        </div>
      `;
      })
      .join("");

    if (window.lucide) window.lucide.createIcons();
    attachSystemButtonListeners();
  }

  function attachSystemButtonListeners() {
    document.querySelectorAll(".btn-add-system").forEach(btn => {
      btn.addEventListener("click", () => {
        const sysId = btn.getAttribute("data-system-id");
        const sys = TMKG_CONFIG.tiffinSystems.find(s => s.id === sysId);
        if (!sys) return;

        let price = sys.price;
        let name = sys.title;
        if (state.subscriptionPeriod === "weekly") {
          price = sys.weeklyPrice;
          name = `${sys.title} (5-Day Weekly Mon–Fri)`;
        } else if (state.subscriptionPeriod === "monthly") {
          price = sys.monthlyPrice;
          name = `${sys.title} (20-Day Monthly)`;
        }

        addToCart({
          id: `${sys.id}-${state.subscriptionPeriod}`,
          name: name,
          price: price,
          type: "tiffin-plan",
          details: sys.subtitle,
          qty: 1
        });
      });
    });

    document.querySelectorAll(".btn-customize-system").forEach(btn => {
      btn.addEventListener("click", () => {
        openCustomizer();
      });
    });
  }

  // 4. Render Weekly Menu in Light Theme
  function renderWeeklyMenu() {
    const dayData = TMKG_CONFIG.weeklyMenu[state.activeDay];
    if (!dayData) return;

    // Day Tabs
    document.querySelectorAll("[data-menu-day]").forEach(tab => {
      const day = tab.getAttribute("data-menu-day");
      const isActive = day === state.activeDay;
      tab.classList.toggle("bg-orange-600", isActive);
      tab.classList.toggle("text-white", isActive);
      tab.classList.toggle("font-bold", isActive);
      tab.classList.toggle("bg-white", !isActive);
      tab.classList.toggle("text-stone-700", !isActive);
      tab.classList.toggle("border", true);
      tab.classList.toggle("border-stone-200", !isActive);
      tab.classList.toggle("border-orange-600", isActive);
    });

    // Meal Time Tabs
    document.querySelectorAll("[data-meal-time]").forEach(tab => {
      const time = tab.getAttribute("data-meal-time");
      const isActive = time === state.activeMealTime;
      tab.classList.toggle("bg-orange-50", isActive);
      tab.classList.toggle("border-orange-600", isActive);
      tab.classList.toggle("text-orange-700", isActive);
      tab.classList.toggle("font-bold", isActive);
      tab.classList.toggle("text-stone-600", !isActive);
    });

    const meal = dayData[state.activeMealTime];
    const container = document.getElementById("weekly-menu-cards");
    if (!container) return;

    container.innerHTML = `
      <div class="light-card rounded-3xl p-6 sm:p-8 col-span-full border-orange-200/80">
        <div class="flex flex-wrap items-center justify-between gap-4 mb-6 pb-6 border-b border-stone-200">
          <div>
            <div class="flex items-center gap-2 mb-1">
              <span class="text-xs uppercase tracking-wider font-bold text-orange-600">${dayData.day} • ${
      state.activeMealTime === "lunch" ? "Lunch Menu" : "Dinner Menu"
    }</span>
              <span class="bg-emerald-50 text-emerald-800 text-xs px-2.5 py-0.5 rounded-full font-bold border border-emerald-200">🌱 100% Pure Vegetarian</span>
            </div>
            <h4 class="text-2xl sm:text-3xl font-extrabold text-stone-900">${dayData.theme}</h4>
          </div>
          <button id="btn-add-today-menu" class="py-3 px-6 rounded-2xl font-bold text-white bg-orange-600 hover:bg-orange-700 transition-all flex items-center gap-2 shadow-md shadow-orange-600/20 active:scale-95">
            <i data-lucide="plus" class="w-4 h-4"></i> Add Today's ${
              state.activeMealTime === "lunch" ? "Lunch" : "Dinner"
            } (£8.49)
          </button>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
          <!-- Tier 1 -->
          <div class="p-5 rounded-2xl bg-stone-50 border border-stone-200">
            <div class="flex items-center gap-2 text-orange-700 text-xs font-bold uppercase tracking-wider mb-2">
              <i data-lucide="flame" class="w-4 h-4 text-orange-600"></i> Tier 1: Fresh Breads & Salad
            </div>
            <h5 class="text-lg font-bold text-stone-900 mb-1">${meal.bread}</h5>
            <p class="text-sm text-stone-600 mb-3">${meal.extra}</p>
            <div class="text-xs text-stone-500 flex items-center gap-2">
              <span class="px-2 py-0.5 rounded bg-white border border-stone-200">Fresh Wholewheat</span>
              <span class="px-2 py-0.5 rounded bg-white border border-stone-200">Pure Cow Ghee</span>
            </div>
          </div>

          <!-- Tier 2 -->
          <div class="p-5 rounded-2xl bg-stone-50 border border-stone-200">
            <div class="flex items-center gap-2 text-red-700 text-xs font-bold uppercase tracking-wider mb-2">
              <i data-lucide="utensils" class="w-4 h-4 text-red-600"></i> Tier 2: Subzis & Curries
            </div>
            <h5 class="text-lg font-bold text-stone-900 mb-1">${meal.curry1}</h5>
            <p class="text-sm text-stone-700 font-semibold mb-2">+ ${meal.curry2}</p>
            <div class="text-xs text-stone-500 flex items-center gap-2">
              <span class="px-2 py-0.5 rounded bg-white border border-stone-200">Farm Paneer</span>
              <span class="px-2 py-0.5 rounded bg-white border border-stone-200">Authentic Spices</span>
            </div>
          </div>

          <!-- Tier 3 -->
          <div class="p-5 rounded-2xl bg-stone-50 border border-stone-200">
            <div class="flex items-center gap-2 text-emerald-800 text-xs font-bold uppercase tracking-wider mb-2">
              <i data-lucide="soup" class="w-4 h-4 text-emerald-600"></i> Tier 3: Lentils & Basmati Rice
            </div>
            <h5 class="text-lg font-bold text-stone-900 mb-1">${meal.dal}</h5>
            <p class="text-sm text-stone-700 font-semibold mb-2">+ ${meal.rice}</p>
            <div class="text-xs text-stone-500 flex items-center gap-2">
              <span class="px-2 py-0.5 rounded bg-white border border-stone-200">Aged Basmati</span>
              <span class="px-2 py-0.5 rounded bg-white border border-stone-200">Jeera Ghee Tadka</span>
            </div>
          </div>
        </div>
      </div>
    `;

    if (window.lucide) window.lucide.createIcons();

    const addMenuBtn = document.getElementById("btn-add-today-menu");
    if (addMenuBtn) {
      addMenuBtn.addEventListener("click", () => {
        addToCart({
          id: `menu-${state.activeDay}-${state.activeMealTime}`,
          name: `${dayData.day} ${state.activeMealTime === "lunch" ? "Lunch" : "Dinner"} Tiffin`,
          price: 8.49,
          type: "daily-menu",
          details: `${meal.curry1}, ${meal.curry2}, ${meal.bread}, ${meal.dal}`,
          qty: 1
        });
      });
    }
  }

  // 5. Render Extras & Chaats in Light Theme
  function renderExtras() {
    const container = document.getElementById("extras-grid");
    if (!container) return;

    container.innerHTML = TMKG_CONFIG.extras
      .map(
        extra => `
      <div class="light-card rounded-2xl p-4 flex flex-col justify-between group">
        <div>
          <div class="h-40 rounded-xl overflow-hidden mb-3 relative bg-stone-100">
            <img src="${extra.image}" alt="${extra.name}" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" loading="lazy" />
            <span class="absolute top-2 left-2 bg-white/95 backdrop-blur-sm text-stone-800 text-[11px] font-bold px-2.5 py-0.5 rounded-full shadow-sm border border-stone-200">${
              extra.category
            }</span>
          </div>
          <h4 class="text-base font-bold text-stone-900">${extra.name}</h4>
          <p class="text-xs text-stone-600 mt-1 mb-3 leading-relaxed">${extra.desc}</p>
        </div>
        <div class="flex items-center justify-between pt-3 border-t border-stone-100">
          <span class="text-lg font-bold text-stone-900">£${extra.price.toFixed(2)}</span>
          <button class="btn-add-extra px-3.5 py-1.5 rounded-xl bg-orange-50 hover:bg-orange-600 text-orange-700 hover:text-white border border-orange-200 hover:border-orange-600 font-bold text-xs transition-all flex items-center gap-1 active:scale-95"
            data-extra-id="${extra.id}">
            <i data-lucide="plus" class="w-3.5 h-3.5"></i> Add
          </button>
        </div>
      </div>
    `
      )
      .join("");

    if (window.lucide) window.lucide.createIcons();

    document.querySelectorAll(".btn-add-extra").forEach(btn => {
      btn.addEventListener("click", () => {
        const id = btn.getAttribute("data-extra-id");
        const extra = TMKG_CONFIG.extras.find(e => e.id === id);
        if (!extra) return;

        addToCart({
          id: extra.id,
          name: extra.name,
          price: extra.price,
          type: "extra",
          details: extra.category,
          qty: 1
        });
      });
    });
  }

  // 6. Postcode Verification in Light Theme
  function checkPostcodeEligibility(rawInput) {
    const input = rawInput.trim().toUpperCase();
    const resultBox = document.getElementById("postcode-result-badge");

    const match = input.match(/^([A-Z]{1,2}\d{1,2})/);
    const prefix = match ? match[1] : input.split(" ")[0];

    if (state.orderType === "pickup") {
      state.currentZone = TMKG_CONFIG.deliveryZones.storePickup;
      if (resultBox) {
        resultBox.className = "mt-3 p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-900 text-xs flex items-center gap-2";
        resultBox.innerHTML = `<i data-lucide="check-circle" class="w-4 h-4 text-emerald-600 shrink-0"></i> <span>Ready for pickup at <strong>48 Alfred Knight Way, Park Central, Birmingham B15 2BH</strong> in 20–25 mins (Free).</span>`;
        if (window.lucide) window.lucide.createIcons();
      }
      renderCartDrawer();
      return true;
    }

    let matchedZone = null;
    for (const zone of TMKG_CONFIG.deliveryZones.zones) {
      if (zone.postcodes.includes(prefix)) {
        matchedZone = zone;
        break;
      }
    }

    if (matchedZone) {
      state.currentZone = matchedZone;
      state.deliveryPostcode = prefix;
      if (resultBox) {
        resultBox.className = "mt-3 p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-900 text-xs flex items-center gap-2";
        resultBox.innerHTML = `<i data-lucide="check-circle" class="w-4 h-4 text-emerald-600 shrink-0"></i> <span>We deliver to <strong>${prefix}</strong> (${matchedZone.name}). Delivery fee: £${matchedZone.fee.toFixed(
          2
        )} (Est. ${matchedZone.estDeliveryTime}). Free delivery on orders over £22.</span>`;
        if (window.lucide) window.lucide.createIcons();
      }
      renderCartDrawer();
      return true;
    } else {
      state.currentZone = null;
      if (resultBox) {
        resultBox.className = "mt-3 p-3 rounded-xl bg-amber-50 border border-amber-200 text-amber-900 text-xs flex items-center gap-2";
        resultBox.innerHTML = `<i data-lucide="info" class="w-4 h-4 text-amber-700 shrink-0"></i> <span>Postcode <strong>${prefix}</strong> is outside our standard instant radius. You can still order for <strong>Store Pickup at Park Central, B15 2BH</strong> or message us on WhatsApp.</span>`;
        if (window.lucide) window.lucide.createIcons();
      }
      renderCartDrawer();
      return false;
    }
  }

  // 7. Order Mode Switcher
  function setOrderMode(mode) {
    state.orderType = mode;

    document.querySelectorAll("[data-order-mode]").forEach(btn => {
      const bMode = btn.getAttribute("data-order-mode");
      const isActive = bMode === mode;
      btn.classList.toggle("bg-orange-600", isActive);
      btn.classList.toggle("text-white", isActive);
      btn.classList.toggle("font-bold", isActive);
      btn.classList.toggle("text-stone-600", !isActive);
      btn.classList.toggle("bg-transparent", !isActive);
    });

    const deliveryAddressSection = document.getElementById("checkout-delivery-fields");
    const pickupAddressSection = document.getElementById("checkout-pickup-info");

    if (deliveryAddressSection) {
      deliveryAddressSection.classList.toggle("hidden", mode === "pickup");
    }
    if (pickupAddressSection) {
      pickupAddressSection.classList.toggle("hidden", mode === "delivery");
    }

    const postcodeInput = document.getElementById("input-postcode");
    if (postcodeInput) {
      checkPostcodeEligibility(postcodeInput.value || "B15 2BH");
    }

    renderCartDrawer();
  }

  // 8. Cart Operations
  function addToCart(item) {
    soundFX.playPop();
    const existing = state.cart.find(i => i.id === item.id);
    if (existing) {
      existing.qty += item.qty || 1;
    } else {
      state.cart.push({ ...item, qty: item.qty || 1 });
    }

    updateCartBadge();
    renderCartDrawer();
    showToast(`Added "${item.name}" to your order!`);
  }

  function updateCartQuantity(index, delta) {
    if (!state.cart[index]) return;
    state.cart[index].qty += delta;
    if (state.cart[index].qty <= 0) {
      state.cart.splice(index, 1);
    }
    updateCartBadge();
    renderCartDrawer();
  }

  function updateCartBadge() {
    const totalItems = state.cart.reduce((sum, item) => sum + item.qty, 0);
    const badges = document.querySelectorAll(".cart-count-badge");
    badges.forEach(b => {
      b.textContent = totalItems;
      b.classList.toggle("hidden", totalItems === 0);
    });

    const floatingBtn = document.getElementById("floating-cart-bar");
    if (floatingBtn) {
      floatingBtn.classList.toggle("translate-y-28", totalItems === 0);
      floatingBtn.classList.toggle("translate-y-0", totalItems > 0);
    }
  }

  function renderCartDrawer() {
    const itemsList = document.getElementById("cart-items-list");
    const subtotalEl = document.getElementById("cart-subtotal");
    const deliveryFeeEl = document.getElementById("cart-delivery-fee");
    const grandTotalEl = document.getElementById("cart-grand-total");
    const emptyState = document.getElementById("cart-empty-state");
    const filledState = document.getElementById("cart-filled-state");

    const subtotal = state.cart.reduce((sum, item) => sum + item.price * item.qty, 0);

    let deliveryFee = 0;
    if (state.orderType === "delivery") {
      if (subtotal >= TMKG_CONFIG.deliveryZones.freeThreshold && subtotal > 0) {
        deliveryFee = 0;
      } else {
        deliveryFee = state.currentZone ? state.currentZone.fee : 1.50;
      }
    }

    const grandTotal = subtotal > 0 ? subtotal + deliveryFee : 0;

    if (subtotalEl) subtotalEl.textContent = `£${subtotal.toFixed(2)}`;
    if (deliveryFeeEl) {
      deliveryFeeEl.textContent = state.orderType === "pickup" ? "FREE (Store Pickup)" : deliveryFee === 0 ? "FREE (Over £22)" : `£${deliveryFee.toFixed(2)}`;
    }
    if (grandTotalEl) grandTotalEl.textContent = `£${grandTotal.toFixed(2)}`;

    const floatingTotal = document.getElementById("floating-cart-total");
    if (floatingTotal) floatingTotal.textContent = `£${grandTotal.toFixed(2)}`;

    if (state.cart.length === 0) {
      if (emptyState) emptyState.classList.remove("hidden");
      if (filledState) filledState.classList.add("hidden");
      if (itemsList) itemsList.innerHTML = "";
      return;
    }

    if (emptyState) emptyState.classList.add("hidden");
    if (filledState) filledState.classList.remove("hidden");

    if (itemsList) {
      itemsList.innerHTML = state.cart
        .map(
          (item, idx) => `
        <div class="p-3.5 rounded-2xl bg-stone-50 border border-stone-200 flex items-center justify-between gap-3">
          <div class="flex-1 min-w-0">
            <h5 class="text-sm font-bold text-stone-900 truncate">${item.name}</h5>
            <p class="text-xs text-stone-500 truncate">${item.details || ""}</p>
            <span class="text-xs font-bold text-orange-700 mt-1 block">£${(item.price * item.qty).toFixed(2)}</span>
          </div>

          <div class="flex items-center gap-2 bg-white border border-stone-200 px-2.5 py-1 rounded-xl shrink-0">
            <button class="w-6 h-6 rounded flex items-center justify-center text-stone-600 hover:text-stone-900 font-bold" onclick="window.cartAction(${idx}, -1)">-</button>
            <span class="text-xs font-bold text-stone-900 w-4 text-center">${item.qty}</span>
            <button class="w-6 h-6 rounded flex items-center justify-center text-stone-600 hover:text-stone-900 font-bold" onclick="window.cartAction(${idx}, 1)">+</button>
          </div>
        </div>
      `
        )
        .join("");
    }
  }

  window.cartAction = (idx, delta) => {
    updateCartQuantity(idx, delta);
  };

  function showToast(message) {
    const toast = document.getElementById("toast-notification");
    if (!toast) return;

    toast.querySelector("#toast-message").textContent = message;
    toast.classList.remove("translate-y-24", "opacity-0");
    toast.classList.add("translate-y-0", "opacity-100");

    setTimeout(() => {
      toast.classList.remove("translate-y-0", "opacity-100");
      toast.classList.add("translate-y-24", "opacity-0");
    }, 2600);
  }

  function openCustomizer() {
    const modal = document.getElementById("customizer-modal");
    if (!modal) return;
    modal.classList.remove("hidden");
  }

  function closeCustomizer() {
    const modal = document.getElementById("customizer-modal");
    if (!modal) return;
    modal.classList.add("hidden");
  }

  function submitWhatsAppOrder() {
    if (state.cart.length === 0) {
      alert("Your cart is empty! Please choose a meal first.");
      return;
    }

    const nameInput = document.getElementById("checkout-name")?.value || "Customer";
    const phoneInput = document.getElementById("checkout-phone")?.value || "Not provided";
    const addressInput = document.getElementById("checkout-address")?.value || "Park Central, Birmingham";
    const slotInput = document.getElementById("checkout-time-slot")?.value || "Lunch (12:00 PM - 1:00 PM)";
    const notesInput = document.getElementById("checkout-notes")?.value || "None";

    const subtotal = state.cart.reduce((sum, item) => sum + item.price * item.qty, 0);
    const deliveryFee = state.orderType === "pickup" ? 0 : subtotal >= 22 ? 0 : 1.50;
    const total = subtotal + deliveryFee;

    let text = `*New Order - TMKG Foods UK Private Limited*\n`;
    text += `📍 *Store:* 48 Alfred Knight Way, Park Central, Birmingham, B15 2BH\n`;
    text += `--------------------------------------\n`;
    text += `*Customer:* ${nameInput}\n`;
    text += `*Phone:* ${phoneInput}\n`;
    text += `*Order Type:* ${state.orderType.toUpperCase()} (${state.orderType === "pickup" ? "Store Collection" : "Doorstep Delivery"})\n`;
    if (state.orderType === "delivery") {
      text += `*Delivery Address:* ${addressInput} (${state.deliveryPostcode})\n`;
    }
    text += `*Time Slot:* ${slotInput}\n`;
    text += `*Notes:* ${notesInput}\n`;
    text += `--------------------------------------\n`;
    text += `*ITEMS ORDERED:*\n`;

    state.cart.forEach((item, idx) => {
      text += `${idx + 1}. ${item.name} x${item.qty} = £${(item.price * item.qty).toFixed(2)}\n`;
    });

    text += `--------------------------------------\n`;
    text += `*Subtotal:* £${subtotal.toFixed(2)}\n`;
    text += `*Delivery Fee:* £${deliveryFee.toFixed(2)}\n`;
    text += `*Total Amount:* £${total.toFixed(2)}\n`;
    text += `--------------------------------------\n`;
    text += `Please confirm my order. Thank you!`;

    const encoded = encodeURIComponent(text);
    const whatsappUrl = `https://wa.me/447557657304?text=${encoded}`;
    window.open(whatsappUrl, "_blank");
  }

  function submitOnlineOrder() {
    if (state.cart.length === 0) {
      alert("Your cart is empty! Please select delicious tiffin meals first.");
      return;
    }

    const name = document.getElementById("checkout-name")?.value.trim();
    const phone = document.getElementById("checkout-phone")?.value.trim();

    if (!name || !phone) {
      alert("Please provide your name and UK mobile number for order verification.");
      return;
    }

    const orderNumber = "TMKG-" + Math.floor(100000 + Math.random() * 900000);
    const confirmModal = document.getElementById("order-confirmation-modal");
    if (confirmModal) {
      document.getElementById("confirm-order-id").textContent = orderNumber;
      document.getElementById("confirm-order-type").textContent =
        state.orderType === "pickup"
          ? "Store Pickup (48 Alfred Knight Way, B15 2BH)"
          : `Delivery to ${state.deliveryPostcode}`;
      document.getElementById("confirm-order-total").textContent =
        document.getElementById("cart-grand-total").textContent;
      confirmModal.classList.remove("hidden");
    }

    if (typeof confetti === "function") {
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 }
      });
    }

    state.cart = [];
    updateCartBadge();
    renderCartDrawer();
    closeCart();
  }

  function setupUIListeners() {
    document.querySelectorAll("[data-order-mode]").forEach(btn => {
      btn.addEventListener("click", () => {
        setOrderMode(btn.getAttribute("data-order-mode"));
      });
    });

    const btnCheckPostcode = document.getElementById("btn-check-postcode");
    const inputPostcode = document.getElementById("input-postcode");
    if (btnCheckPostcode && inputPostcode) {
      btnCheckPostcode.addEventListener("click", () => {
        checkPostcodeEligibility(inputPostcode.value);
      });
      inputPostcode.addEventListener("keyup", e => {
        if (e.key === "Enter") {
          checkPostcodeEligibility(inputPostcode.value);
        }
      });
    }

    document.querySelectorAll("[data-sub-period]").forEach(btn => {
      btn.addEventListener("click", () => {
        state.subscriptionPeriod = btn.getAttribute("data-sub-period");
        document.querySelectorAll("[data-sub-period]").forEach(b => {
          const isAct = b === btn;
          b.classList.toggle("bg-orange-600", isAct);
          b.classList.toggle("text-white", isAct);
          b.classList.toggle("font-bold", isAct);
          b.classList.toggle("text-stone-600", !isAct);
          b.classList.toggle("bg-transparent", !isAct);
        });
        renderTiffinSystems();
      });
    });

    document.querySelectorAll("[data-menu-day]").forEach(tab => {
      tab.addEventListener("click", () => {
        state.activeDay = tab.getAttribute("data-menu-day");
        renderWeeklyMenu();
      });
    });

    document.querySelectorAll("[data-meal-time]").forEach(tab => {
      tab.addEventListener("click", () => {
        state.activeMealTime = tab.getAttribute("data-meal-time");
        renderWeeklyMenu();
      });
    });

    const openCartBtns = document.querySelectorAll(".btn-open-cart");
    const closeCartBtns = document.querySelectorAll(".btn-close-cart");
    const closeCartBtn = document.getElementById("btn-close-cart");
    const cartBackdrop = document.getElementById("cart-backdrop");

    openCartBtns.forEach(b => b.addEventListener("click", openCart));
    closeCartBtns.forEach(b => b.addEventListener("click", closeCart));
    if (closeCartBtn) closeCartBtn.addEventListener("click", closeCart);
    if (cartBackdrop) cartBackdrop.addEventListener("click", closeCart);

    const closeCustomizerBtn = document.getElementById("btn-close-customizer");
    if (closeCustomizerBtn) closeCustomizerBtn.addEventListener("click", closeCustomizer);

    const btnSaveCustomTiffin = document.getElementById("btn-save-custom-tiffin");
    if (btnSaveCustomTiffin) {
      btnSaveCustomTiffin.addEventListener("click", () => {
        const bread = document.querySelector('input[name="cust-bread"]:checked')?.value || "4x Phulkas";
        const curry1 = document.querySelector('input[name="cust-curry1"]:checked')?.value || "Paneer Butter Masala";
        const curry2 = document.querySelector('input[name="cust-curry2"]:checked')?.value || "Aloo Gobi Matar";
        const dal = document.querySelector('input[name="cust-dal"]:checked')?.value || "Yellow Dal Tadka";
        const rice = document.querySelector('input[name="cust-rice"]:checked')?.value || "Jeera Basmati Rice";
        const notes = document.getElementById("cust-special-instructions")?.value || "";

        addToCart({
          id: `custom-tiffin-${Date.now()}`,
          name: "Custom 3-Tier Dabba",
          price: 8.99,
          type: "custom-tiffin",
          details: `${curry1}, ${curry2}, ${bread}, ${dal}, ${rice} ${notes ? "(" + notes + ")" : ""}`,
          qty: 1
        });

        closeCustomizer();
      });
    }

    const btnWhatsappOrder = document.getElementById("btn-whatsapp-order");
    if (btnWhatsappOrder) btnWhatsappOrder.addEventListener("click", submitWhatsAppOrder);

    const btnOnlineOrder = document.getElementById("btn-submit-order");
    if (btnOnlineOrder) btnOnlineOrder.addEventListener("click", submitOnlineOrder);

    const btnCloseConfirm = document.getElementById("btn-close-confirm-modal");
    if (btnCloseConfirm) {
      btnCloseConfirm.addEventListener("click", () => {
        document.getElementById("order-confirmation-modal").classList.add("hidden");
      });
    }
  }

  function openCart() {
    const drawer = document.getElementById("cart-drawer");
    const backdrop = document.getElementById("cart-backdrop");
    if (drawer && backdrop) {
      backdrop.classList.remove("hidden");
      setTimeout(() => {
        backdrop.classList.remove("opacity-0");
        drawer.classList.remove("translate-x-full");
      }, 10);
    }
  }

  function closeCart() {
    const drawer = document.getElementById("cart-drawer");
    const backdrop = document.getElementById("cart-backdrop");
    if (drawer && backdrop) {
      drawer.classList.add("translate-x-full");
      backdrop.classList.add("opacity-0");
      setTimeout(() => {
        backdrop.classList.add("hidden");
      }, 300);
    }
  }

  // Initialize
  init3D();
  renderTiffinSystems();
  renderWeeklyMenu();
  renderExtras();
  setupUIListeners();
  checkPostcodeEligibility("B15 2BH");
  if (window.lucide) window.lucide.createIcons();
});
